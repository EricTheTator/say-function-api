export default {
  async fetch(request) {
    const url = new URL(request.url);
    const keyword = url.searchParams.get("keyword") || "";
    return new Response(JSON.stringify(`Eric Hedgepeth says ${keyword}`), {
      headers: { "content-type": "application/json" }
    });
  }
}
