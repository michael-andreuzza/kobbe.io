// Site token is public by design: it only identifies the site in Kobbe.
const KOBBE_TOKEN = "996f51cb.0EZHVIaNsKiNLpfqBR_RmtZ0jj_obT4O";

const AI_BOTS =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|anthropic-ai|PerplexityBot|Perplexity-User|Gemini-Deep-Research|meta-externalagent|meta-externalfetcher|MistralAI-User|DuckAssistBot|Amazonbot|Bytespider|CCBot|cohere-ai|YouBot|AI2Bot|Diffbot/i;

/** Report AI crawler visits to Kobbe in the background. Regular visitors are never sent. */
function reportAiCrawler(
  request: Request,
  waitUntil: (promise: Promise<unknown>) => void,
): void {
  const userAgent = request.headers.get("user-agent") ?? "";
  if (!AI_BOTS.test(userAgent)) return;
  waitUntil(
    fetch("https://app.kobbe.io/api/crawlers", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-analytics-token": KOBBE_TOKEN,
      },
      body: JSON.stringify({ path: new URL(request.url).pathname, userAgent }),
    }).catch(() => {}),
  );
}

type PagesContext = {
  request: Request;
  next: () => Response | Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
};

export async function onRequest(context: PagesContext): Promise<Response> {
  reportAiCrawler(context.request, (p) => context.waitUntil(p));
  return context.next();
}
