export type TikTokProfile = {
  username: string;
  displayName: string;
  avatarUrl: string;
  biography: string;
  followers: number;
  following: number;
  likes: number;
  videos: number;
  verified: boolean;
};

/** Cifras compactas al estilo de TikTok, conservando el número exacto para title/ARIA. */
export function formatProfileCount(value: number): string {
  return new Intl.NumberFormat("es", {
    notation: "compact",
    maximumFractionDigits: 1,
  })
    .format(value)
    .replace(/\u00a0/g, " ");
}

export function formatExactCount(value: number): string {
  return new Intl.NumberFormat("es", { maximumFractionDigits: 0 }).format(value);
}
