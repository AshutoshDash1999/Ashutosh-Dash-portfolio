import { type NextRequest, NextResponse } from "next/server";
import {
  getPostHogAssetsHostname,
  getPostHogIngestHostname,
} from "@/lib/posthog-region";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/ph")) {
    const url = new URL(request.url);
    const hostname = pathname.startsWith("/ph/static/")
      ? getPostHogAssetsHostname()
      : getPostHogIngestHostname();

    const newPathname = pathname.replace(/^\/ph/, "");

    const headers = new Headers(request.headers);
    headers.set("host", hostname);
    // Remove accept-encoding to let fetch handle compression automatically
    headers.delete("accept-encoding");

    try {
      const response = await fetch(
        `https://${hostname}${newPathname}${url.search}`,
        {
          method: request.method,
          headers: headers,
          body: request.body,
          duplex: "half",
        } as RequestInit,
      );

      // Create new headers from response
      const responseHeaders = new Headers(response.headers);
      // Remove content-encoding as we're getting raw data
      responseHeaders.delete("content-encoding");
      // Versioned SDK assets (e.g. /static/*.js?v=1.333.0) are immutable per version.
      if (
        response.ok &&
        pathname.startsWith("/ph/static/") &&
        url.searchParams.has("v")
      ) {
        responseHeaders.set(
          "cache-control",
          "public, max-age=31536000, immutable",
        );
      }

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
      });
    } catch (error) {
      // Handle aborted requests (client disconnected)
      if (
        error instanceof Error &&
        (error.name === "AbortError" ||
          (error as NodeJS.ErrnoException).code === "ECONNRESET")
      ) {
        return new Response(
          JSON.stringify({ error: "Client closed connection" }),
          {
            status: 499,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
      // Handle other fetch errors
      return new Response(JSON.stringify({ error: "Proxy request failed" }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/ph/:path*",
};
