export default {
  async fetch(request) {
    const incomingUrl = new URL(request.url);
    const url = new URL(request.url);
    url.protocol = "https:";
    // Dec 15, 2026: cdn.vocadesk.com DNS was removed from GoDaddy, causing
    // Cloudflare Error 1016 (HTTP 530 Origin DNS error) when proxying via
    // cdn.vocadesk.com. Fetch directly from the GitHub Pages origin
    // (callcat-ai.github.io/embed-sdk/...) instead so embed-cdn.callcat.ai
    // works independently of vocadesk.com DNS. Dec 22, 2026: the GitHub org was
    // renamed Vocadesk -> callcat-ai, so Pages now serves from callcat-ai.github.io.
    url.hostname = "callcat-ai.github.io";
    url.pathname = "/embed-sdk" + incomingUrl.pathname;

    const originRequest = new Request(url, request);
    originRequest.headers.set("Host", "callcat-ai.github.io");

    // cacheTtl: 0 - never let Cloudflare's edge cache a response from here.
    // GitHub Pages has its own propagation delay after a release publishes;
    // without this, a 404 hit during that window gets cached for hours,
    // blocking every customer loading a brand-new versioned bundle.
    const response = await fetch(originRequest, {
      redirect: "manual",
      cf: { cacheTtl: 0, cacheEverything: false },
    });

    // Rewrite any GitHub Pages /embed-sdk/... redirect Location back to the
    // public embed-cdn.callcat.ai root path.
    const location = response.headers.get("Location");
    if (location) {
      const headers = new Headers(response.headers);
      headers.set(
        "Location",
        location.replace(
          /^https?:\/\/callcat-ai\.github\.io\/embed-sdk(\/|$)/i,
          `${incomingUrl.origin}/`,
        ),
      );
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  },
};
