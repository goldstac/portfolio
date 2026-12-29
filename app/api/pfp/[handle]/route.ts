const HANDLE_PATTERN = /^[A-Za-z0-9_]{1,15}$/;
const UPSTREAM = "https://unavatar.io/x/";
const RETRIES = 3;

/**
 * Same-origin avatar proxy. unavatar is reachable but flaky, so a failed
 * attempt is retried before giving up; successful responses are cached by
 * Next's data cache and by the browser via the headers below.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string }> },
) {
  const handle = decodeURIComponent((await params).handle).trim();

  if (!handle || !HANDLE_PATTERN.test(handle)) {
    return new Response("Bad handle", { status: 400 });
  }

  for (let attempt = 0; attempt < RETRIES; attempt += 1) {
    try {
      const response = await fetch(`${UPSTREAM}${handle}`, {
        cache: "force-cache",
        next: { revalidate: 60 * 60 * 24 * 7 },
      });

      if (response.ok) {
        const body = await response.arrayBuffer();
        return new Response(body, {
          headers: {
            "content-type": response.headers.get("content-type") ?? "image/jpeg",
            "cache-control": "public, max-age=604800, stale-while-revalidate=86400",
          },
        });
      }
    } catch {
      // transient network error — retry
    }
  }

  return new Response("Avatar unavailable", { status: 404 });
}
