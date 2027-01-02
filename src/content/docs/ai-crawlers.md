---
title: AI crawlers
description: See how often ChatGPT, Claude, Perplexity, and other AI tools read your pages, and which pages they read.
order: 38.5
category: Analyze
navLabel: AI crawlers
---

AI tools like ChatGPT, Claude, and Perplexity read websites to train their models, to build their search results, and to answer questions people ask them. They don't run JavaScript, so the Kobbe tracker never sees them. To count these visits, your server tells Kobbe when an AI crawler requests a page.

The **AI crawlers** page in your dashboard then shows:

- **Crawler visits**: every visit from a known AI tool.
- **User requests**: visits made because someone asked an AI about your page right now, like ChatGPT or Claude opening a link to answer a question. These are the closest thing to a recommendation.
- **AI tools**: which crawlers visit you, who runs them, and why: model training, AI search, or a user request.
- **Pages**: which pages AI tools read the most, and which ones they read [without sending you visitors](#pages-ai-reads-without-sending-visitors).

AI crawler visits don't count toward your monthly usage.

## Pages AI reads without sending visitors

In the **Pages** card, open the **Read, no visitors** tab. It lists pages that AI tools opened in the selected period, but where no visitor from an AI app landed.

- **User requests**: how often an AI opened the page because someone asked about it. Pages with the most of these come first: the AI used your page to answer, and nobody clicked through.
- **Crawler visits**: every AI visit to the page, including model training and AI search.

These pages are a good place to add something an AI answer can't replace, like a tool, a template, or a clear next step.

The tab shows the top 10 pages and leaves out files such as `robots.txt` and stylesheets. Some AI apps don't say where a visitor came from, so a page listed here may still have had a few.

## How it works

Add a small snippet to your server or edge middleware. On each request, it checks the user agent against a list of AI crawlers and, only when it matches, sends the page path and user agent to Kobbe in the background. Regular visitors are never sent, and your pages don't wait for Kobbe to respond.

The quickest way to set it up is **Site settings → Integrations → AI crawlers**: it has the snippet for your platform with your site token already filled in. Copy it, deploy, and the **AI crawlers** page appears in your sidebar as soon as the first AI crawler visits.

The snippets below are the same, with your site token read from an environment variable named `KOBBE_TOKEN`. Your token is the `data-token` value of your tracker script, shown in **Site settings → Installation**.

## Next.js

Add this to `middleware.ts` at the root of your project, or merge it into your existing middleware:

```ts
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server"

const AI_BOTS =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|Gemini-Deep-Research|meta-external|MistralAI-User|DuckAssistBot|Amazonbot|Bytespider|CCBot|cohere-ai|YouBot|AI2Bot|Diffbot/i

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const userAgent = request.headers.get("user-agent") ?? ""
  if (AI_BOTS.test(userAgent)) {
    event.waitUntil(
      fetch("https://app.kobbe.io/api/crawlers", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-analytics-token": process.env.KOBBE_TOKEN ?? "",
        },
        body: JSON.stringify({ path: request.nextUrl.pathname, userAgent }),
      }).catch(() => {})
    )
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/|api/|favicon.ico).*)"],
}
```

## Cloudflare Workers

If your site runs on Cloudflare, or is proxied through Cloudflare, add the check to a Worker in front of it:

```js
const AI_BOTS =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|Gemini-Deep-Research|meta-external|MistralAI-User|DuckAssistBot|Amazonbot|Bytespider|CCBot|cohere-ai|YouBot|AI2Bot|Diffbot/i

export default {
  async fetch(request, env, ctx) {
    const userAgent = request.headers.get("user-agent") ?? ""
    if (AI_BOTS.test(userAgent)) {
      ctx.waitUntil(
        fetch("https://app.kobbe.io/api/crawlers", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-analytics-token": env.KOBBE_TOKEN,
          },
          body: JSON.stringify({ path: new URL(request.url).pathname, userAgent }),
        }).catch(() => {})
      )
    }
    return fetch(request)
  },
}
```

## Express and Node.js

```js
const AI_BOTS =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|Gemini-Deep-Research|meta-external|MistralAI-User|DuckAssistBot|Amazonbot|Bytespider|CCBot|cohere-ai|YouBot|AI2Bot|Diffbot/i

app.use((req, res, next) => {
  const userAgent = req.get("user-agent") ?? ""
  if (AI_BOTS.test(userAgent)) {
    fetch("https://app.kobbe.io/api/crawlers", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-analytics-token": process.env.KOBBE_TOKEN,
      },
      body: JSON.stringify({ path: req.path, userAgent }),
    }).catch(() => {})
  }
  next()
})
```

## Other servers

Any backend can report visits with one HTTP request:

```bash
curl -X POST https://app.kobbe.io/api/crawlers \
  -H "content-type: application/json" \
  -H "x-analytics-token: YOUR_SITE_TOKEN" \
  -d '{"path": "/pricing", "userAgent": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)"}'
```

You can also send up to 50 visits at once as a JSON array. Kobbe ignores user agents it doesn't recognize as AI crawlers, and strips query strings from paths.

## Static sites

Sites served as plain files, without a server or middleware, can't run these snippets. If your domain is on Cloudflare, use the Worker above. Otherwise, the AI crawlers page stays empty.
