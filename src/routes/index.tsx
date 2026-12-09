import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { lookupTikTokUser } from "@/lib/tiktok.functions";
import type { TikTokProfile } from "@/lib/tiktok-profile";
import { BadgeCheck, ChevronLeft } from "lucide-react";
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

type Step = "welcome" | "user" | "plans";

function Index() {
  const [step, setStep] = useState<Step>("welcome");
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

  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-background px-5 pb-16 pt-6 text-foreground">
      <div aria-hidden="true" className="app-ambient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]" />
      <div aria-hidden="true" className="app-grid pointer-events-none absolute inset-x-[-30%] top-[210px] -z-10 h-[300px]" />
      <div className="mx-auto w-full max-w-md">
        <header className="mb-8 flex h-10 items-center justify-between">
          {step !== "welcome" ? (
            <button onClick={() => setStep(step === "plans" ? "user" : "welcome")} className="-ml-1 inline-flex items-center text-[17px] text-primary">
              <ChevronLeft className="h-6 w-6" strokeWidth={2} /> Atrás
            </button>
          ) : <span />}
          <div className="flex gap-1.5" aria-label="Progreso">
            {(["welcome", "user", "plans"] as Step[]).map((s) => (
              <span key={s} className={`h-1.5 rounded-full transition-all ${s === step ? "w-5 bg-foreground" : "w-1.5 bg-border"}`} />
            ))}
          </div>
        </header>

        {step === "welcome" && (
          <section className="flex min-h-[78dvh] flex-col animate-in fade-in duration-500">
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="relative mb-10 flex items-center justify-center">
                <div aria-hidden="true" className="absolute h-40 w-40 rounded-full bg-foreground/[0.08] blur-3xl" />
                <div aria-hidden="true" className="absolute h-[116px] w-[116px] rounded-[34px] border border-foreground/[0.06]" />
                <div className="relative flex h-[88px] w-[88px] items-center justify-center rounded-[26px] border border-foreground/15 bg-card shadow-[var(--shadow-soft)]">
                  <div aria-hidden="true" className="absolute inset-px rounded-[25px] border border-foreground/[0.035]" />
                  <BadgeCheck className="h-11 w-11 text-foreground" strokeWidth={1.35} />
                </div>
              </div>
              <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Servicio profesional</p>
              <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em]">Verificado<br />TikTok</h1>
              <p className="mt-4 max-w-[19rem] text-[17px] leading-relaxed text-muted-foreground">
                Preparamos y gestionamos tu solicitud de verificación con un proceso claro y seguro.
              </p>
              <div className="mt-10 grid w-full grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-4">
                {[["3", "Pasos"], ["24 h", "Entrega desde"], ["100%", "Seguro"]].map(([v, l]) => (
                  <div key={l} className="px-2">
                    <p className="text-[19px] font-semibold tracking-tight">{v}</p>
                    <p className="text-[12px] text-muted-foreground">{l}</p>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setStep("user")} className="mt-10 h-[52px] w-full rounded-2xl bg-foreground text-[17px] font-semibold text-background transition active:scale-[0.98]">
              Comenzar
            </button>
            <p className="mt-4 text-center text-[12px] text-muted-foreground">
              Al continuar aceptas los <Link to="/terminos" className="text-foreground underline underline-offset-2">Términos y condiciones</Link>
            </p>
          </section>
        )}

        {step === "user" && (
          <AccountStep
            username={username}
            valid={valid}
            checking={checking}
            error={lookupError}
            profile={profile}
            onUsernameChange={(value) => { setUsername(value); setLookupError(null); setProfile(null); }}
            onSearch={() => void verifyAndContinue()}
            onConfirm={() => { if (profile) setStep("plans"); }}
            onChangeAccount={() => { setProfile(null); setLookupError(null); }}
          />
        )}

        {step === "plans" && profile && (
          <section className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-px w-6 bg-foreground/35" /> Paso 2 de 2 · Planes
            </div>
            <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.03em]">Elige tu plan</h2>
            <p className="mt-2 max-w-[20rem] text-[14px] leading-relaxed text-muted-foreground">Tres niveles de acompañamiento, con condiciones claras desde el inicio.</p>
            <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt="" referrerPolicy="no-referrer" className="h-7 w-7 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold uppercase text-background">{profile.username.charAt(0)}</span>
              )}
              <span className="truncate text-[14px] font-medium">{profile.displayName} · @{profile.username}</span>
              <BadgeCheck className="h-4 w-4 shrink-0 text-primary" strokeWidth={2} aria-label="Cuenta encontrada" />
            </div>

            <div className="mt-8"><PricingPlans profile={profile} /></div>
          </section>
        )}
      </div>
    </main>
  );
}
