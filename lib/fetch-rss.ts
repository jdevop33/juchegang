export type RssItem = {
  id: string
  title: string
  link: string
  pubDate?: string
  description?: string
  content?: string
}

function stripCdata(value: string | undefined): string | undefined {
  if (!value) return value
  return value.replace(/<!\[CDATA\[|\]\]>/g, "").trim()
}

function extractTag(block: string, tag: string): string | undefined {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i")
  const m = block.match(regex)
  return stripCdata(m?.[1] ?? undefined)
}

const NAMED_ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }

function decodeEntities(value: string): string {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, body: string) => {
    if (body[0] !== "#") return NAMED_ENTITIES[body.toLowerCase()] ?? match
    const code = body[1].toLowerCase() === "x" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10)
    return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match
  })
}

/**
 * A feed title as plain text. Feeds escape titles twice over: once for XML
 * (unless the title sits in CDATA) and once because the title is itself HTML,
 * so "&amp;#8217;" and "<![CDATA[&#8217;]]>" both mean an apostrophe. Without
 * this the page prints the entity literally.
 */
function extractTitle(block: string, tag: string): string | undefined {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"))
  if (!m) return undefined
  const raw = m[1]
  const xmlDecoded = raw.includes("<![CDATA[") ? raw.replace(/<!\[CDATA\[|\]\]>/g, "") : decodeEntities(raw)
  return decodeEntities(xmlDecoded).trim()
}

/**
 * A feed description as plain text, for printing as a summary. Descriptions are
 * HTML, escaped once or twice like titles, so strip tags and decode in two
 * passes: the first decode can uncover markup that was XML-escaped.
 */
export function htmlToText(value: string | undefined): string | undefined {
  if (!value) return value
  const stripTags = (s: string) => s.replace(/<[^>]*>/g, " ")
  return decodeEntities(stripTags(decodeEntities(stripTags(value)))).replace(/\s+/g, " ").trim()
}

export async function fetchRssItems(feedUrl: string, limit = 5): Promise<RssItem[]> {
  try {
    const res = await fetch(feedUrl, { next: { revalidate: 900 } })
    if (!res.ok) return []
    const xml = await res.text()

    // RSS 2.0 items
    const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) || []
    const rssItems: RssItem[] = itemMatches.slice(0, limit).map((block, idx) => {
      const guid = extractTag(block, "guid") || `${idx}`
      const title = extractTitle(block, "title") || "Untitled"
      const link = extractTag(block, "link") || ""
      const pubDate = extractTag(block, "pubDate")
      const description = extractTag(block, "description")
      const content = extractTag(block, "content:encoded")
      return { id: guid, title, link, pubDate, description, content }
    })

    if (rssItems.length > 0) return rssItems

    // Atom entries (fallback)
    const entryMatches = xml.match(/<entry[\s\S]*?<\/entry>/gi) || []
    const atomItems: RssItem[] = entryMatches.slice(0, limit).map((block, idx) => {
      const id = extractTag(block, "id") || `${idx}`
      const title = extractTitle(block, "title") || "Untitled"
      // <link href="..." />
      const linkMatch = block.match(/<link[^>]*href=\"([^\"]+)\"[^>]*\/>/i)
      const link = linkMatch?.[1] || extractTag(block, "link") || ""
      const pubDate = extractTag(block, "updated") || extractTag(block, "published")
      const description = extractTag(block, "summary")
      const content = extractTag(block, "content")
      return { id, title, link, pubDate, description, content }
    })

    return atomItems
  } catch {
    return []
  }
}

export function extractFirstYouTubeUrl(html?: string): string | undefined {
  if (!html) return undefined
  const urlRegex = /(https?:\/\/www\.youtube\.com\/watch\?v=[^"'\s<]+|https?:\/\/youtu\.be\/[^"'\s<]+)/i
  const match = html.match(urlRegex)
  return match?.[0]
}

export type YouTubeFeedVideo = {
  id: string
  title: string
  publishedAt: string
  thumbnail: string
  url: string
}

/**
 * Latest uploads of a channel, read from YouTube's public Atom feed.
 *
 * Use this from server components. The feed needs no API key and costs no
 * quota, where the Data API's search call (app/api/youtube) costs 100 units of
 * a 10,000-unit day each time. A server component also cannot call
 * fetch("/api/...") : a relative URL has no host on the server, so the call
 * throws and the section it feeds stays empty.
 */
export async function fetchYouTubeChannelVideos(channelId: string, limit = 6): Promise<YouTubeFeedVideo[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) return []
    const xml = await res.text()
    const entries = xml.match(/<entry[\s\S]*?<\/entry>/gi) || []
    const videos: YouTubeFeedVideo[] = []
    for (const block of entries) {
      const id = extractTag(block, "yt:videoId")
      const publishedAt = extractTag(block, "published")
      if (!id || !/^[\w-]{6,20}$/.test(id) || !publishedAt) continue
      videos.push({
        id,
        title: extractTitle(block, "title") || "Untitled",
        publishedAt,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`,
      })
      if (videos.length >= limit) break
    }
    return videos
  } catch {
    return []
  }
}
