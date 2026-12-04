import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { parseTikTokProfile } from "./tiktok-profile.server";
import type { TikTokProfile } from "./tiktok-profile";

export type TikTokLookup =
  | { status: "found"; profile: TikTokProfile }
  | { status: "not_found" }
  | { status: "error" };

export const lookupTikTokUser = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ username: z.string().regex(/^[a-zA-Z0-9._]{2,24}$/) }).parse(d))
  .handler(async ({ data }): Promise<TikTokLookup> => {
    const profileUrl = `https://www.tiktok.com/@${data.username}`;
    try {
      const res = await fetch(profileUrl, {
        headers: {
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
          "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/6051.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        },
        signal: AbortSignal.timeout(10000),
      });

      if (res.status === 404) return { status: "not_found" };
      if (res.ok) {
        const profile = parseTikTokProfile(await res.text(), data.username);
        if (profile) return { status: "found", profile };
      } else {
        console.error(`TikTok profile request failed [${res.status}]`);
      }

      // oEmbed distingue una cuenta inexistente de un bloqueo temporal de la página pública.
      const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(profileUrl)}`;
      const oembed = await fetch(oembedUrl, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(8000),
      });
      if (oembed.status === 400 || oembed.status === 404) return { status: "not_found" };
      if (!oembed.ok) {
        console.error(`TikTok oEmbed request failed [${oembed.status}]`);
        return { status: "error" };
      }
      const json = (await oembed.json()) as { author_url?: string };
      return json.author_url ? { status: "error" } : { status: "not_found" };
    } catch (e) {
      console.error("TikTok profile lookup error", e);
      return { status: "error" };
    }
  });
