import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type TikTokLookup =
  | { status: "found"; username: string; displayName: string }
  | { status: "not_found" }
  | { status: "error" };

export const lookupTikTokUser = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ username: z.string().regex(/^[a-zA-Z0-9._]{2,24}$/) }).parse(d))
  .handler(async ({ data }): Promise<TikTokLookup> => {
    const url = `https://www.tiktok.com/oembed?url=${encodeURIComponent(`https://www.tiktok.com/@${data.username}`)}`;
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) });
      if (res.status === 400 || res.status === 404) return { status: "not_found" };
      if (!res.ok) {
        console.error(`TikTok lookup failed [${res.status}]`);
        return { status: "error" };
      }
      const json = (await res.json()) as { author_name?: string; author_url?: string; code?: number };
      if (!json.author_url) return { status: "not_found" };
      const handle = json.author_url.split("@")[1] ?? data.username;
      return { status: "found", username: handle, displayName: json.author_name ?? handle };
    } catch (e) {
      console.error("TikTok lookup error", e);
      return { status: "error" };
    }
  });
