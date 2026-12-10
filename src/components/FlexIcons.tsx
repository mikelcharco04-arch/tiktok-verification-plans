import { forwardRef, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string; absoluteStrokeWidth?: boolean };
export type LucideIcon = ReturnType<typeof makeIcon>;

/** Rounded, bold outline icons with solid accents, inspired by the Flex reference. */
function makeIcon(name: string, outline: string, solid?: string) {
  return forwardRef<SVGSVGElement, IconProps>(function FlexIcon({ size = 24, strokeWidth: _strokeWidth, absoluteStrokeWidth: _absoluteStrokeWidth, children, ...props }, ref) {
    const labelled = Boolean(props["aria-label"] || props["aria-labelledby"]);
    return (
      <svg ref={ref} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden={labelled ? undefined : true} data-flex-icon={name} {...props}>
        <path d={outline} />
        {solid && <path d={solid} fill="currentColor" stroke="none" />}
        {children}
      </svg>
    );
  });
}

export const ArrowRight = makeIcon("arrow-right", "M4 12h15m-6-6 6 6-6 6");
export const ArrowLeft = makeIcon("arrow-left", "M20 12H5m6-6-6 6 6 6");
export const ArrowDown = makeIcon("arrow-down", "M12 4v15m-6-6 6 6 6-6");
export const ChevronRight = makeIcon("chevron-right", "m9 5 7 7-7 7");
export const ChevronLeft = makeIcon("chevron-left", "m15 5-7 7 7 7");
export const ChevronDown = makeIcon("chevron-down", "m5 9 7 7 7-7");
export const ChevronUp = makeIcon("chevron-up", "m5 15 7-7 7 7");
export const Check = makeIcon("check", "m5 12 4.5 4.5L19 7");
export const X = makeIcon("close", "m6 6 12 12M18 6 6 18");
export const Minus = makeIcon("minus", "M5 12h14");
export const Search = makeIcon("search", "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6");
export const AtSign = makeIcon("at-sign", "M16 8v6c0 3 6 3 6-2a10 10 0 1 0-4 8M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0");
export const BadgeCheck = makeIcon("badge-check", "m8 12 3 3 5-6", "M12 1.7c2.2 0 2.5 2 4.2 2.4 1.9.4 3.5.1 4.1 2.1.5 1.7-.6 3.1-.2 4.6.5 1.8 2 2.9 1 4.7-1 1.7-2.8 1.5-4 2.6-1.2 1.2-1.3 3.2-3.3 3.5-1.7.3-2.8-1.2-4.4-1.2-1.8 0-3.2 1.1-4.6-.2-1.3-1.2-.8-3.1-1.7-4.4-1-1.4-3-1.8-3-3.7 0-1.8 1.8-2.6 2.4-4.1.6-1.6-.1-3.5 1.5-4.6 1.4-1 3.1-.2 4.6-.8C10.1 2.1 10.5 1.7 12 1.7Z");
export const CircleCheck = makeIcon("circle-check", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-14 0 3.5 3.5L17 9");
export const Heart = makeIcon("heart", "M12 20S3 15 3 8.7C3 3.4 9.2 2 12 6c2.8-4 9-2.6 9 2.7C21 15 12 20 12 20Z", "M12 17.8s-6.7-4.3-6.7-9c0-3.1 3.7-4.5 6.7-.2 3-4.3 6.7-2.9 6.7.2 0 4.7-6.7 9-6.7 9Z");
export const Users = makeIcon("users", "M3 20v-2c0-3 3-4 6-4s6 1 6 4v2m2-6c3 0 4 2 4 4v2", "M9 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9 1a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z");
export const UserRound = makeIcon("user", "M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z", "M3 20c0-4 3-7 9-7s9 3 9 7c0 1-3 2-9 2s-9-1-9-2Z");
export const Loader2 = makeIcon("loading", "M12 3a9 9 0 1 0 9 9", "M18 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z");
export const Clock = makeIcon("clock", "M5 5a9 9 0 1 0 14 0M12 6v6l4 3", "M12 1.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z");
export const Sparkles = makeIcon("sparkles", "M12 3c0 5-3 8-8 9 5 1 8 4 8 9 0-5 3-8 8-9-5-1-8-4-8-9Z", "m20 2 .9 2.1L23 5l-2.1.9L20 8l-.9-2.1L17 5l2.1-.9L20 2Z");
export const Headphones = makeIcon("headphones", "M3 13v-2a9 9 0 0 1 18 0v2M5 12c-2 0-2 2-2 4s0 4 2 4h2v-8H5Zm14 0c2 0 2 2 2 4s0 4-2 4h-2v-8h2");
export const ShieldCheck = makeIcon("shield-check", "M12 2c-3 2-6 2-9 3v6c0 5 4 8 9 11 5-3 9-6 9-11V5c-3-1-6-1-9-3Zm-5 10 3.5 3.5L17 9");
export const LineChart = makeIcon("growth", "M3 3v15c0 2 1 3 3 3h15M7 14l5-5 4 3 5-7", "M7 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z");
export const CreditCard = makeIcon("credit-card", "M7 4h10c3 0 4 1 4 4v8c0 3-1 4-4 4H7c-3 0-4-1-4-4V8c0-3 1-4 4-4Z", "M3 8h18v4H3Zm4 7h5v2H7Z");
export const Lock = makeIcon("lock", "M7 10V7a5 5 0 0 1 10 0v3M7 10h10c3 0 4 1 4 4v3c0 3-1 4-4 4H7c-3 0-4-1-4-4v-3c0-3 1-4 4-4Z", "M12 13a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-1 3h2v3h-2Z");
export const Mail = makeIcon("mail", "M7 4h10c3 0 4 1 4 4v8c0 3-1 4-4 4H7c-3 0-4-1-4-4V8c0-3 1-4 4-4Zm-4 3 9 7 9-7");
export const Eye = makeIcon("eye", "M2 12S5 5 12 5s10 7 10 7-3 7-10 7S2 12 2 12Z", "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z");
export const EyeOff = makeIcon("eye-off", "m3 3 18 18M6 6c-3 2-4 6-4 6s3 7 10 7c2 0 4-1 6-3M10 5h2c7 0 10 7 10 7l-2 3M9 9a4 4 0 0 0 6 6");
export const LogOut = makeIcon("log-out", "M10 3H7c-3 0-4 1-4 4v10c0 3 1 4 4 4h3m4-14 5 5-5 5M9 12h12");
export const AlertCircle = makeIcon("alert", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5", "M12 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z");
export const RotateCcw = makeIcon("retry", "M3 10a9 9 0 1 1 1 7M3 4v6h6");
export const Circle = makeIcon("circle", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z");
export const PanelLeft = makeIcon("panel", "M7 3h10c3 0 4 1 4 4v10c0 3-1 4-4 4H7c-3 0-4-1-4-4V7c0-3 1-4 4-4Zm2 0v18");
export const GripVertical = makeIcon("grip", "", "M8 3h3v3H8Zm5 0h3v3h-3ZM8 10h3v3H8Zm5 0h3v3h-3ZM8 17h3v3H8Zm5 0h3v3h-3Z");
export const MoreHorizontal = makeIcon("more", "", "M4 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z");
export { Lock as LockKeyhole, ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon };