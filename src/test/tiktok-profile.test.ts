import { describe, expect, it } from "vitest";
import { parseTikTokProfile } from "@/lib/tiktok-profile.server";
import { formatExactCount, formatProfileCount } from "@/lib/tiktok-profile";

function profileHtml(userInfo: unknown): string {
  return `<html><body><script id="__UNIVERSAL_DATA_FOR_REHYDRATION__" type="application/json">${JSON.stringify({
    __DEFAULT_SCOPE__: { "webapp.user-detail": { statusCode: 0, userInfo } },
  })}</script></body></html>`;
}

describe("Perfil público de TikTok", () => {
  it("extrae el avatar, la biografía y las estadísticas reales", () => {
    const profile = parseTikTokProfile(
      profileHtml({
        user: {
          uniqueId: "tiktok",
          nickname: "TikTok",
          avatarLarger: "https://example.com/avatar.jpg",
          signature: "Make Your Day",
          verified: true,
        },
        stats: {
          followerCount: 97_400_000,
          followingCount: 2,
          heartCount: 470_300_000,
          videoCount: 1512,
        },
      }),
      "tiktok",
    );

    expect(profile).toEqual({
      username: "tiktok",
      displayName: "TikTok",
      avatarUrl: "https://example.com/avatar.jpg",
      biography: "Make Your Day",
      followers: 97_400_000,
      following: 2,
      likes: 470_300_000,
      videos: 1512,
      verified: true,
    });
  });

  it("no inventa un perfil cuando TikTok no devuelve datos de usuario", () => {
    expect(parseTikTokProfile(profileHtml({}), "cuenta_inexistente")).toBeNull();
    expect(parseTikTokProfile("<html></html>", "cuenta_inexistente")).toBeNull();
  });

  it("abrevia las cifras y conserva su formato exacto", () => {
    expect(formatProfileCount(97_400_000)).toBe("97,4 M");
    expect(formatProfileCount(150_000)).toBe("150 mil");
    expect(formatExactCount(97_400_000)).toBe("97.400.000");
  });
});
