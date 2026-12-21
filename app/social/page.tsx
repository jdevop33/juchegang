// Server component: remove client directive and async data on server

import Image from "next/image"
import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import FocalImage from "@/components/focal-image"
import { socialProfiles } from "@/lib/social-profiles"
import { trustedSources } from "@/data/trusted-sources"
import { fetchRssItems, extractFirstYouTubeUrl, fetchYouTubeChannelVideos, htmlToText } from "@/lib/fetch-rss"
import { TrustedStoryCard } from "@/components/trusted-story-card"
import TtsButton from "@/components/tts-button"
import { featuredVideos } from "@/data/featured-videos"
import { FeaturedLecture } from "@/components/featured-lecture"
import { featuredChannels } from "@/data/featured-channels"
import { FeaturedChannel } from "@/components/featured-channel"
import { personalInspiration } from "@/data/personal-inspiration"
import { PersonalInspiration } from "@/components/personal-inspiration"
import { TelegramFeed } from "@/components/telegram-feed"
import { telegramFeed, telegramChannels } from "@/data/telegram-feed"
import SocialContent from "./social-content"

export const metadata = {
  alternates: { canonical: "/social" },
  title: "Social Media",
  description: "Follow Juche GanG across platforms. Updates, media and analysis.",
  openGraph: {
    title: "Social Media — Juche GanG",
    description: "Follow Juche GanG across platforms. Updates, media and analysis.",
    images: [
      { url: "/gallery/paektu-hero-6.webp", width: 1200, height: 630, alt: "Juche Social" },
    ],
  },
}

export const revalidate = 900 // 15 minutes

export default async function SocialPage() {
  // Trusted sources aggregation (server-side)
  const rssSources = trustedSources.filter((s) => s.kind === 'rss' && s.feedUrl)
  const youtubeSources = trustedSources.filter((s) => s.kind === 'youtube')
  const linkSources = trustedSources.filter((s) => s.kind === 'link')

  const trustedStories = (await Promise.all(
    rssSources.map(async (src) => {
      try {
        const items = await fetchRssItems(src.feedUrl as string, 5)
        return items
          .filter((it) => typeof it.title === 'string' && typeof it.link === 'string')
          .map((it) => ({
            id: `${src.id}-${it.id}`,
            title: it.title,
            url: it.link,
            publishedAt: it.pubDate,
            summary: htmlToText(it.description),
            youtubeUrl: extractFirstYouTubeUrl(it.content || it.description),
            sourceName: src.sourceName,
            author: src.author,
          }))
      } catch {
        return [] as any[]
      }
    })
  ))
    .flat()

  const trustedVideos = (await Promise.all(
    youtubeSources.map(async (src) => {
      if (!src.youtubeChannelId) return [] as any[]
      const vids = await fetchYouTubeChannelVideos(src.youtubeChannelId)
      return vids.slice(0, 1).map((v) => ({
        id: `${src.id}-${v.id}`,
        title: v.title,
        url: v.url,
        publishedAt: v.publishedAt,
        thumbnail: v.thumbnail,
        sourceName: src.sourceName,
      }))
    })
  ))
    .flat()

  // Pre-fetch videos for featured channels
  const featuredChannelVideosMap: Record<string, any[]> = {}
  await Promise.all(
    featuredChannels.map(async (fc) => {
      if (fc.channelId) {
        const vids = await fetchYouTubeChannelVideos(fc.channelId)
        featuredChannelVideosMap[fc.id] = vids
      } else {
        featuredChannelVideosMap[fc.id] = []
      }
    })
  )

  return (
    <>
      <JucheHeader />
      <SocialContent
        trustedStories={trustedStories}
        trustedVideos={trustedVideos}
        featuredChannelVideosMap={featuredChannelVideosMap}
      />
      <JucheFooter />
    </>
  )
}


