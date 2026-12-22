# What's deployed where

The single map of the JucheGang / juche.org web properties: which repository builds which live site, and which repositories are dead. Every repository README in this family links here. **Update this file whenever a site moves.**

Last verified 21 December 2026 by checking live DNS, HTTP responses, page content and Vercel build statuses against each repository's code.

## ⚠️ Current status (21 December 2026)

**kim.juche.org is down.** It answers `404 DEPLOYMENT_NOT_FOUND`. DNS still points at Vercel, but Vercel has no deployment assigned to that domain. The site itself is fine: the `juchegang-astro` project in the koreawins team builds `main` successfully and serves it at [kim.han-minjok.org](https://kim.han-minjok.org). To bring kim.juche.org back, add it under that project's Settings → Domains.

**The jesse-james-projects Vercel account is no longer blocked, but its `juchegang` project is not reliable.** On 25 November it answered every push to this repo with "Account is blocked". On 21 December it built two of three consecutive commits of a pull request and failed the one in between, which changed only this file, while `of8wins` (panda3) built all three. Its build logs can only be read from inside that account. Both projects build this repo, so each push builds twice; which of the two holds the juche.org domain is still unconfirmed.

**juchegang.ca no longer builds from GitHub.** A pull request opened on jessejamesvictoria/juchegang0f8 on 21 December got no Vercel status at all, where the one on 28 October got a preview build. A blocked account is not the cause: the account started builds for this repo the same day. A note added here on 25 November says the Vercel project was pointed at a private GitLab repo, `jessecares/juchegang0f8`. That repo is not visible from GitHub tooling, so it is unconfirmed, but it fits. Until this is settled, a change merged on GitHub does not reach juchegang.ca. Either reconnect the Vercel project to the GitHub repo, or apply changes on GitLab too. On 21 December the live site still matched GitHub `main` (same 23 essays in the same order).

**juche.org** is live, renewed to December 2027, and redirects www to the bare domain.

## Live sites

| Site | Source repository | Vercel projects that build it (team) | Stack | What it is |
|------|-------------------|-----------------------|-------|------------|
| [juchegang.ca](https://juchegang.ca) and www | [jessejamesvictoria/juchegang0f8](https://github.com/jessejamesvictoria/juchegang0f8) on GitHub, but see the status note: Vercel may now build from GitLab `jessecares/juchegang0f8` | `juchegang.ca` (jesse-james-projects) | Next.js 15 | Personal journal: long-form essays, The Current, numerology explorer |
| [juche.org](https://juche.org) and www | [jdevop33/juchegang](https://github.com/jdevop33/juchegang) (this repo) | `juchegang` (jesse-james-projects) **and** `of8wins` (panda3) | Next.js 15 | The 48 Laws of Excellence, briefings, peace and reunification content. Also served at sovereign-alpha.vercel.app |
| [kim.juche.org](https://kim.juche.org) (**down**) and [kim.han-minjok.org](https://kim.han-minjok.org) | [jessejamesvictoria/juchegang-astro](https://github.com/jessejamesvictoria/juchegang-astro) | `juchegang-astro` (koreawins, team name "solidarity"). It holds kim.han-minjok.org but not kim.juche.org | Astro | "The die is cast" strategic-intelligence hub: The Current, Arithmetic, Report 7394-K, Support |
| [tiger.juche.org](https://tiger.juche.org) | [cherishwins/v0-korean-tiger-unity-campaign](https://github.com/cherishwins/v0-korean-tiger-unity-campaign) | `v0-korean-tiger-unity-campaign` (Jpanda) | Next.js (v0) | The Tiger Reunites campaign |

The projects are spread over four Vercel teams: jesse-james-projects, panda3, koreawins and Jpanda. **This repo is built by two Vercel projects**, so every push builds twice. Only one can hold the juche.org domain. Open each project's Domains tab, keep the one that holds it, and disconnect the Git link on the other.

### Accounts

| | juchegang.ca | juche.org (and subdomains) |
|---|---|---|
| Registrar | GoDaddy Domains Canada | GoDaddy.com |
| Expires | 13 October 2027 | 11 December 2027 |
| DNS | Cloudflare, records set to DNS only | Cloudflare, records set to DNS only |

Keep the Cloudflare records **grey-clouded (DNS only)**. Vercel issues the TLS certificates itself, and proxying through Cloudflare on top of Vercel causes redirect loops unless SSL is set to Full (strict).

## Not deployed

Nothing serves these. They are kept only as history.

| Repository | What it was | Last real commit | Recommendation |
|------------|-------------|------------------|----------------|
| [cherishwins/juchegang-astro](https://github.com/cherishwins/juchegang-astro) | Fork of jessejamesvictoria/juchegang-astro, stopped at its first few commits | May 2026 | Archive. The live code is in the jessejamesvictoria repo |
| [jdevop33/juche](https://github.com/jdevop33/juche) | Next.js starter, "Juche - One Korea, One Spirit" | April 2025 | Archive |
| [jdevop33/juche-web](https://github.com/jdevop33/juche-web) | Next.js starter, "Juche Empowerment" | December 2024 | Archive |
| [jdevop33/juche33](https://github.com/jdevop33/juche33) | "The Unbroken Path", an alternate-history narrative | April 2025 | Archive, or fold the story into juche.org |
| Vercel project `juchegang` (Jpanda team) | Its only deployment failed in December 2025. No custom domain | December 2025 | Delete the Vercel project |

## Naming

Repository names do not match their sites today, which is why this file exists. Renaming each live repository to its domain (for example `juchegang-ca`, `juche-org`, `kim-juche-org`, `tiger-juche-org`) would make this map self-evident. GitHub redirects old names after a rename, and Vercel tracks repositories by ID, so deploys keep working; confirm each project's Git settings in Vercel afterwards.
