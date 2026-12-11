import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { lookupTikTokUser } from "@/lib/tiktok.functions";
import type { TikTokProfile } from "@/lib/tiktok-profile";
import { ArrowDown, ArrowRight, BadgeCheck, Check, Menu, Search, Sparkles, X } from "@/components/FlexIcons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AccountStep } from "@/components/AccountStep";
import { PricingPlans } from "@/components/PricingPlans";
import seoCover from "@/assets/verificado-seo-cover.jpg.asset.json";

const socialImageUrl = `https://tiktok-verification-plans.lovable.app${seoCover.url}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verificado TikTok — Planes de verificación" },
      { name: "description", content: "Servicio profesional de preparación y gestión de verificación para cuentas de TikTok." },
      { property: "og:title", content: "Verificado TikTok" },
      { property: "og:description", content: "Servicio profesional de preparación y gestión de verificación para cuentas de TikTok." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: socialImageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: socialImageUrl },
    ],
  }),
  component: Index,
});

function Index() {
  const hydrated = useHydrated();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmedProfile, setConfirmedProfile] = useState<TikTokProfile | null>(null);
  const [username, setUsername] = useState("");
  const clean = username.replace(/^@+/, "").trim();
  const valid = /^[a-zA-Z0-9._]{2,24}$/.test(clean);
  const lookup = useServerFn(lookupTikTokUser);
  const [checking, setChecking] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [profile, setProfile] = useState<TikTokProfile | null>(null);

  async function verifyAndContinue() {
    if (!valid || checking) return;
    setChecking(true);
    setLookupError(null);
    try {
      const r = await lookup({ data: { username: clean } });
      if (r.status === "found") {
        setProfile(r.profile);
      } else if (r.status === "not_found") {
        setLookupError(`No encontramos la cuenta @${clean} en TikTok. Revisa que esté bien escrita.`);
      } else {
        setLookupError("No pudimos conectar con TikTok. Inténtalo de nuevo en unos segundos.");
      }
    } catch {
      setLookupError("No pudimos conectar con TikTok. Inténtalo de nuevo en unos segundos.");
    } finally {
      setChecking(false);
    }
  }

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }

  return (
    <div className="relative isolate min-h-dvh overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="app-ambient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]" />
      <div aria-hidden="true" className="app-grid pointer-events-none absolute inset-x-[-15%] top-[290px] -z-10 h-[380px]" />

      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
            <BadgeCheck className="h-7 w-7" strokeWidth={1.4} /> Verificado TikTok
          </Link>
          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={12} style={{ animation: "none" }} className="w-[min(320px,calc(100vw-40px))] rounded-3xl border-border bg-card p-3 shadow-[var(--shadow-card)]">
              <p className="px-4 pb-3 pt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Explora la página</p>
              <nav aria-label="Menú principal" className="space-y-1">
                {([["inicio", "Inicio", "01"], ["cuenta", "Tu cuenta", "02"], ["planes", "Planes", "03"]] as const).map(([id, label, number]) => (
                  <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="flex min-h-14 items-center gap-4 rounded-2xl px-4 text-[16px] font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                    <span aria-hidden="true" className="font-mono text-[11px] text-muted-foreground">{number}</span><span className="flex-1">{label}</span><ArrowRight size={18} className="text-muted-foreground" />
                  </a>
                ))}
              </nav>
            </PopoverContent>
          </Popover>
        </div>
      </header>

      <main>
        <section id="inicio" className="mx-auto flex max-w-6xl scroll-mt-32 flex-col items-center px-5 pb-16 pt-20 text-center sm:px-8 sm:pb-24 sm:pt-28">
          <div className="relative mb-9 flex h-24 w-24 items-center justify-center rounded-[28px] border border-foreground/15 bg-card shadow-[var(--shadow-soft)]">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[40px] border border-foreground/[0.06]" />
            <BadgeCheck className="h-12 w-12" strokeWidth={1.2} />
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Tu presencia. El siguiente nivel.</p>
          <h1 className="mt-5 text-[52px] font-semibold leading-[1.02] tracking-[-0.055em] sm:text-[88px]">Verificado <span className="block text-muted-foreground sm:inline">TikTok</span></h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted-foreground sm:text-[19px]">Preparamos y gestionamos tu solicitud de verificación. Un proceso claro, un perfil real y el acompañamiento que necesitas.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#cuenta" className="inline-flex h-12 items-center gap-5 rounded-full bg-foreground px-7 text-[14px] font-semibold text-background">Comenzar <ArrowRight className="h-4 w-4" /></a>
            <a href="#planes" className="inline-flex h-12 items-center gap-5 rounded-full border border-border bg-card/60 px-7 text-[14px] font-medium">Explorar planes <ArrowDown className="h-4 w-4" /></a>
          </div>
          <p className="mt-5 text-[11px] text-muted-foreground">Servicio independiente. La verificación final la decide TikTok.</p>
          <div className="mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-border border-y border-border py-6">
            {[["01", "Encuentra tu cuenta"], ["02", "Confirma tu perfil"], ["03", "Elige tu plan"]].map(([number, label]) => (
              <div key={number} className="px-2"><p className="font-mono text-[12px] text-muted-foreground">{number}</p><p className="mt-2 text-[12px] font-medium sm:text-[15px]">{label}</p></div>
            ))}
          </div>
        </section>

        <section id="cuenta" className="mx-auto grid max-w-6xl scroll-mt-36 gap-10 border-t border-border px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:py-24">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Conoce tu punto de partida</p>
            <h2 className="mt-5 max-w-md text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] sm:text-[48px]">Todo comienza<br />con tu perfil.</h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">Buscamos tu cuenta en TikTok para mostrar tu nombre, foto, biografía y estadísticas públicas. Tú confirmas el perfil antes de elegir un plan.</p>
            <div className="mt-8 space-y-5">
              {([[Search, "Búsqueda real", "Los datos públicos de tu propia cuenta."], [Check, "Tú tienes el control", "Revisa el perfil y confirma que es el tuyo."], [Sparkles, "Planes personalizados", "Tu perfil integrado en cada propuesta."]] as const).map(([Icon, title, text]) => {
                const ItemIcon = Icon;
                return <div key={String(title)} className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card"><ItemIcon className="h-4 w-4" strokeWidth={1.5} /></span><div><p className="text-[14px] font-medium">{String(title)}</p><p className="mt-1 text-[13px] text-muted-foreground">{String(text)}</p></div></div>;
              })}
            </div>
          </div>
          <div className="min-w-0 rounded-[28px] border border-border bg-card/55 p-5 shadow-[var(--shadow-card)] sm:p-8" data-testid={hydrated ? "account-ready" : undefined}>
            <AccountStep
              username={username}
              valid={valid}
              checking={checking}
              error={lookupError}
              profile={profile}
              onUsernameChange={(value) => { setUsername(value); setLookupError(null); setProfile(null); setConfirmedProfile(null); }}
              onSearch={() => void verifyAndContinue()}
              onConfirm={() => { if (profile) { setConfirmedProfile(profile); scrollToSection("planes"); } }}
              onChangeAccount={() => { setProfile(null); setLookupError(null); setConfirmedProfile(null); }}
            />
          </div>
        </section>

        <section id="planes" className="mx-auto max-w-6xl scroll-mt-36 border-t border-border px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div><p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Acompañamiento a tu medida</p><h2 className="mt-4 text-[36px] font-semibold tracking-[-0.04em] sm:text-[48px]">Elige tu plan</h2><p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">Tres niveles de acompañamiento, con condiciones claras desde el inicio.</p></div>
            {confirmedProfile ? <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[13px]"><Check className="h-4 w-4 shrink-0" /><span className="truncate">Perfil confirmado · @{confirmedProfile.username}</span></div> : <p className="max-w-xs text-[12px] leading-relaxed text-muted-foreground">Explora los planes. Confirma tu cuenta para verlos con tus datos reales.</p>}
          </div>
          <PricingPlans profile={confirmedProfile} onIdentify={() => scrollToSection("cuenta")} />
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
          <div><p className="text-[14px] font-semibold">Verificado TikTok</p><p className="mt-2 max-w-lg text-[11px] leading-relaxed text-muted-foreground">Servicio independiente, sin afiliación con TikTok o ByteDance. No garantizamos la aprobación de la verificación.</p></div>
          <Link to="/terminos" className="shrink-0 text-[12px] text-muted-foreground underline underline-offset-4">Términos y condiciones</Link>
        </div>
      </footer>
    </div>
  );
}
