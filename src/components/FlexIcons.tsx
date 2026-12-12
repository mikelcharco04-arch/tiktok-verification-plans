import { forwardRef, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string; absoluteStrokeWidth?: boolean };
export type LucideIcon = ReturnType<typeof makeIcon>;

/** One optical grid for bespoke rounded silhouettes and bold, solid accents. */
function makeIcon(name: string, outline: string, solid?: string) {
  return forwardRef<SVGSVGElement, IconProps>(function FlexIcon({ size = 24, strokeWidth: _strokeWidth, absoluteStrokeWidth: _absoluteStrokeWidth, children, ...props }, ref) {
    const labelled = Boolean(props["aria-label"] || props["aria-labelledby"]);
    return (
      <svg ref={ref} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" focusable="false" role={labelled ? "img" : undefined} aria-hidden={labelled ? undefined : true} data-flex-icon={name} {...props}>
        {solid && <path d={solid} fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none" />}
        {outline && <path d={outline} />}
        {children}
      </svg>
    );
  });
}

const tick = "M5.2 11.1a1.7 1.7 0 0 1 2.4 0l3 3 6.3-7.4a1.7 1.7 0 0 1 2.6 2.2l-7.5 8.8a1.7 1.7 0 0 1-2.5.1l-4.3-4.3a1.7 1.7 0 0 1 0-2.4Z";
const seal = "M12 1.3c1.6 0 2.2 1.7 3.5 2.2 1.4.6 3-.2 4.1.9 1.1 1.1.3 2.7.9 4.1.5 1.3 2.2 1.9 2.2 3.5s-1.7 2.2-2.2 3.5c-.6 1.4.2 3-.9 4.1-1.1 1.1-2.7.3-4.1.9-1.3.5-1.9 2.2-3.5 2.2s-2.2-1.7-3.5-2.2c-1.4-.6-3 .2-4.1-.9-1.1-1.1-.3-2.7-.9-4.1C2.5 14.2.8 13.6.8 12s1.7-2.2 2.2-3.5c.6-1.4-.2-3 .9-4.1 1.1-1.1 2.7-.3 4.1-.9C9.8 3 10.4 1.3 12 1.3Z";
const sealCutout = "M7.2 11.5a1.3 1.3 0 0 1 1.8 0l2 2 4.2-4.9a1.3 1.3 0 0 1 2 1.7l-5.1 6a1.3 1.3 0 0 1-1.9.1l-3-3a1.3 1.3 0 0 1 0-1.9Z";

export const ArrowRight = makeIcon("arrow-right", "M3.5 12h15", "M13.1 5.7a1.4 1.4 0 0 1 2 0l5.3 5.3a1.4 1.4 0 0 1 0 2l-5.3 5.3a1.4 1.4 0 0 1-2-2l4.3-4.3-4.3-4.3a1.4 1.4 0 0 1 0-2Z");
export const ArrowLeft = makeIcon("arrow-left", "M20.5 12h-15", "M10.9 5.7a1.4 1.4 0 0 0-2 0L3.6 11a1.4 1.4 0 0 0 0 2l5.3 5.3a1.4 1.4 0 0 0 2-2L6.6 12l4.3-4.3a1.4 1.4 0 0 0 0-2Z");
export const ArrowDown = makeIcon("arrow-down", "M12 3.5v15", "M5.7 13.1a1.4 1.4 0 0 1 2 0l4.3 4.3 4.3-4.3a1.4 1.4 0 0 1 2 2L13 20.4a1.4 1.4 0 0 1-2 0l-5.3-5.3a1.4 1.4 0 0 1 0-2Z");
export const ChevronRight = makeIcon("chevron-right", "M9 6.5 14.5 12 9 17.5");
export const ChevronLeft = makeIcon("chevron-left", "m15 6.5-5.5 5.5 5.5 5.5");
export const ChevronDown = makeIcon("chevron-down", "m6.5 9 5.5 5.5L17.5 9");
export const ChevronUp = makeIcon("chevron-up", "m6.5 15 5.5-5.5 5.5 5.5");
export const Check = makeIcon("check", "", tick);
export const X = makeIcon("close", "m7 7 10 10M17 7 7 17");
export const Minus = makeIcon("minus", "M6 12h12");
export const Menu = makeIcon("menu", "M4 6h16M4 12h12M4 18h7", "M19 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z");
export const Search = makeIcon("search", "M17.2 10a7.2 7.2 0 1 1-14.4 0 7.2 7.2 0 0 1 14.4 0ZM6.7 9a3.4 3.4 0 0 1 2.4-2.4", "m16 14.5 5.5 5.5a1.8 1.8 0 0 1-2.5 2.5L13.5 17Z");
export const AtSign = makeIcon("at-sign", "M16.5 7.5v6c0 3 5 3 5-1.5a9.5 9.5 0 1 0-4.2 7.9M16.5 11.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0");
export const BadgeCheck = makeIcon("badge-check", "", seal + sealCutout);
export const CircleCheck = makeIcon("circle-check", "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0Z", sealCutout);
export const Video = makeIcon("video", "M7 3.5h10c3 0 4.5 1.5 4.5 4.5v8c0 3-1.5 4.5-4.5 4.5H7c-3 0-4.5-1.5-4.5-4.5V8C2.5 5 4 3.5 7 3.5Z", "M9 8.2c0-.9 1-1.4 1.7-.9l5.3 3.8c.6.5.6 1.3 0 1.8l-5.3 3.8c-.7.5-1.7 0-1.7-.9V8.2Z");
export const UserPlus = makeIcon("user-plus", "M3 21v-2c0-3.3 2.5-5.5 6-5.5 2 0 3.5.6 4.5 1.6M18 13v8M14 17h8", "M9 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z");
export const Heart = makeIcon("heart", "", "M12 21s-9.5-5.5-9.5-12C2.5 2.9 9 1.8 12 6c3-4.2 9.5-3.1 9.5 3 0 6.5-9.5 12-9.5 12Z");
export const Users = makeIcon("users", "M16.8 14c3.3.2 4.7 2 4.7 5M2.5 20v-2c0-2.8 2.8-4.5 6.5-4.5s6.5 1.7 6.5 4.5v2", "M9 2a4.3 4.3 0 1 0 0 8.6A4.3 4.3 0 0 0 9 2Zm9 1a3.3 3.3 0 1 0 0 6.6A3.3 3.3 0 0 0 18 3Z");
export const UserRound = makeIcon("user", "M16.3 6.5a4.3 4.3 0 1 1-8.6 0 4.3 4.3 0 0 1 8.6 0Z", "M12 13c-5.7 0-9.5 3.2-9.5 7 0 1.5 4 2 9.5 2s9.5-.5 9.5-2c0-3.8-3.8-7-9.5-7Z");
export const Loader2 = makeIcon("loading", "M12 3a9 9 0 1 0 9 9", "M19.2 3.2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z");
export const Clock = makeIcon("clock", "M5.5 5.5a9 9 0 1 0 13 0M12 7v5l3.5 2", "M12 1a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z");
export const Sparkles = makeIcon("sparkles", "", "M10.5 3c.7 0 1.1.4 1.3 1.1l1.6 4.6 4.6 1.6c1.4.5 1.4 2.1 0 2.6l-4.6 1.6-1.6 4.6c-.5 1.4-2.1 1.4-2.6 0l-1.6-4.6L3 12.9c-1.4-.5-1.4-2.1 0-2.6l4.6-1.6 1.6-4.6c.2-.7.6-1.1 1.3-1.1ZM20 1l1 2.5 2.5 1L21 5.5 20 8l-1-2.5-2.5-1 2.5-1L20 1Zm.5 15 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z");
export const Headphones = makeIcon("headphones", "M3 13v-2a9 9 0 0 1 18 0v4c0 4-2 6-6 6", "M5 11H4c-2 0-2 2-2 4s0 4 2 4h1c1 0 2-1 2-2v-4c0-1-1-2-2-2Zm14 0h1c2 0 2 2 2 4s0 4-2 4h-1c-1 0-2-1-2-2v-4c0-1 1-2 2-2ZM13 19h2v4h-2a2 2 0 0 1 0-4Z");
export const ShieldCheck = makeIcon("shield-check", "M12 2c-3 2-5.5 2.4-8.5 3v6c0 4.5 3.5 7.8 8.5 11 5-3.2 8.5-6.5 8.5-11V5c-3-.6-5.5-1-8.5-3Z", sealCutout);
export const LineChart = makeIcon("growth", "M3 3v14c0 3 1 4 4 4h14M7 14l5-5 4 3 5-7", "M7 11.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z");
export const CreditCard = makeIcon("credit-card", "M7 4h10c3.3 0 4.5 1.2 4.5 4.5v7c0 3.3-1.2 4.5-4.5 4.5H7c-3.3 0-4.5-1.2-4.5-4.5v-7C2.5 5.2 3.7 4 7 4Z", "M2.5 8h19v4h-19ZM7 15h4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Z");
export const Lock = makeIcon("lock", "M7.5 10V7a4.5 4.5 0 0 1 9 0v3", "M7 9h10c3 0 4.5 1.5 4.5 4.5v4c0 3-1.5 4.5-4.5 4.5H7c-3 0-4.5-1.5-4.5-4.5v-4C2.5 10.5 4 9 7 9Zm5 4a2 2 0 0 0-1 3.7V19h2v-2.3A2 2 0 0 0 12 13Z");
export const Mail = makeIcon("mail", "M7 4h10c3.3 0 4.5 1.2 4.5 4.5v7c0 3.3-1.2 4.5-4.5 4.5H7c-3.3 0-4.5-1.2-4.5-4.5v-7C2.5 5.2 3.7 4 7 4Zm-4 3 7 5.5c1.2 1 2.8 1 4 0L21 7");
export const Eye = makeIcon("eye", "M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z", "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z");
export const EyeOff = makeIcon("eye-off", "m3 3 18 18M6 6c-2.5 2-4 6-4 6s3.5 6.5 10 6.5c2.5 0 4.5-.9 6-2.5M10 5.5h2c6.5 0 10 6.5 10 6.5l-2 3M9 9a4 4 0 0 0 6 6");
export const LogOut = makeIcon("log-out", "M10 3H7c-3 0-4.5 1.5-4.5 4.5v9C2.5 19.5 4 21 7 21h3M10 12h9", "M16 6.5c0-1 1.2-1.5 1.9-.8l5.3 5.5c.4.4.4 1.2 0 1.6l-5.3 5.5c-.7.7-1.9.2-1.9-.8v-11Z");
export const AlertCircle = makeIcon("alert", "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6.5v5.5", "M12 15a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z");
export const RotateCcw = makeIcon("retry", "M4 9a9 9 0 1 1 0 7", "M2 3c0-1 1.2-1.5 1.9-.8l6.4 6.4c.7.7.2 1.9-.8 1.9H3.2C2.5 10.5 2 10 2 9.3V3Z");
export const Circle = makeIcon("circle", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z");
export const PanelLeft = makeIcon("panel", "M7 3h10c3 0 4 1 4 4v10c0 3-1 4-4 4H7c-3 0-4-1-4-4V7c0-3 1-4 4-4Z", "M3 7c0-3 1-4 4-4h2v18H7c-3 0-4-1-4-4V7Z");
export const GripVertical = makeIcon("grip", "", "M8 3a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 8 3Zm8 0a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 16 3Zm-8 7.3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm8 0a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM8 17.6a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm8 0a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z");
export const MoreHorizontal = makeIcon("more", "", "M4 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z");
export { Lock as LockKeyhole, ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon };
