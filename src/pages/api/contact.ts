import type { APIRoute } from "astro";
import { getApiBaseUrl } from "../../lib/portfolio";

/**
 * Same-origin proxy to the backend Express POST /api/contact endpoint.
 * Avoids browser CORS issues across both Raspberry Pi and Railway deployments.
 */
export const POST: APIRoute = async ({ request }) => {
  const backendUrl = `${getApiBaseUrl()}/api/contact`;

  let body: string;
  try {
    const json = await request.json();
    body = JSON.stringify(json);
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON payload." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const upstream = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(request.headers.get("x-forwarded-for")
          ? { "X-Forwarded-For": request.headers.get("x-forwarded-for")! }
          : {}),
      },
      body,
    });

    const responseText = await upstream.text();
    return new Response(responseText, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (err) {
    console.error("[api/contact proxy] Backend unreachable:", err);
    return new Response(
      JSON.stringify({
        error: "Unable to reach the contact service right now. Please try again later.",
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
