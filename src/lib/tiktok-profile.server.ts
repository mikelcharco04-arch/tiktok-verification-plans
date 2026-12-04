import type { TikTokProfile } from "./tiktok-profile";

type JsonObject = Record<string, unknown>;

function asObject(value: unknown): JsonObject | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as JsonObject)
    : null;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asCount(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function readScriptJson(html: string, id: string): unknown {
  const script = new RegExp(
    `<script\\b[^>]*\\bid=["']${id}["'][^>]*>([\\s\\S]*?)<\\/script>`,
    "i",
  ).exec(html);
  const json = script?.[1];
  if (!json) return null;
  try {
    return JSON.parse(json) as unknown;
  } catch {
    return null;
  }
}

/** Extrae únicamente los datos públicos incrustados por TikTok en su página de perfil. */
export function parseTikTokProfile(html: string, fallbackUsername: string): TikTokProfile | null {
  const root = asObject(readScriptJson(html, "__UNIVERSAL_DATA_FOR_REHYDRATION__"));
  const scope = asObject(root?.["__DEFAULT_SCOPE__"]);
  const detail = asObject(scope?.["webapp.user-detail"]);
  const info = asObject(detail?.["userInfo"]);
  const user = asObject(info?.["user"]);
  const stats = asObject(info?.["stats"]);
  if (!user || !stats) return null;

  const followers = asCount(stats["followerCount"]);
  const following = asCount(stats["followingCount"]);
  const likes = asCount(stats["heartCount"]) ?? asCount(stats["heart"]);
  const videos = asCount(stats["videoCount"]);
  if (followers === null || following === null || likes === null || videos === null) return null;

  const username = asString(user["uniqueId"]).trim() || fallbackUsername;
  return {
    username,
    displayName: asString(user["nickname"]).trim() || username,
    avatarUrl:
      asString(user["avatarLarger"]) || asString(user["avatarMedium"]) || asString(user["avatarThumb"]),
    biography: asString(user["signature"]).trim(),
    followers,
    following,
    likes,
    videos,
    verified: user["verified"] === true,
  };
}
