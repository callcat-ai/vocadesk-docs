export default {
  async fetch(request) {
    const incomingUrl = new URL(request.url);
    const url = new URL(request.url);
    url.protocol = "https:";
    // Dec 15, 2026: docs.vocadesk.com DNS was removed from GoDaddy, causing
    // Cloudflare Error 1016 (HTTP 530 Origin DNS error) when proxying via
    // docs.vocadesk.com. Fetch directly from the GitHub Pages origin
    // (callcat-ai.github.io/vocadesk-docs/...) instead so docs.callcat.ai
    // works independently of vocadesk.com DNS. Dec 22, 2026: the GitHub org was
    // renamed Vocadesk -> callcat-ai, so Pages now serves from callcat-ai.github.io.
    url.hostname = "callcat-ai.github.io";
    url.pathname = "/vocadesk-docs" + incomingUrl.pathname;

    const originRequest = new Request(url, request);
    originRequest.headers.set("Host", "callcat-ai.github.io");

    const response = await fetch(originRequest, { redirect: "manual" });

    // Rewrite any GitHub Pages /vocadesk-docs/... trailing-slash redirect
    // Location back to the public docs.callcat.ai root path.
    const location = response.headers.get("Location");
    if (location) {
      const headers = new Headers(response.headers);
      headers.set(
        "Location",
        location.replace(
          /^https?:\/\/callcat-ai\.github\.io\/vocadesk-docs(\/|$)/i,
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
