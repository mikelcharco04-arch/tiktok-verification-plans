import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { lookupTikTokUser } from "@/lib/tiktok.functions";
import type { TikTokProfile } from "@/lib/tiktok-profile";
import { BadgeCheck, ChevronLeft, ArrowRight, Check, AtSign, Lock, Loader2 } from "lucide-react";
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
        setStep("plans");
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
    <main className="min-h-dvh bg-background px-5 pb-16 pt-6 text-foreground">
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
              <div className="relative mb-10">
                <div className="flex h-[88px] w-[88px] items-center justify-center rounded-[26px] bg-foreground shadow-[var(--shadow-card)]">
                  <BadgeCheck className="h-11 w-11 text-background" strokeWidth={1.5} />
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
          <section className="animate-in fade-in slide-in-from-right-4 duration-300">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Paso 1 de 2</p>
            <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.02em]">Tu cuenta</h2>
            <p className="mt-2 text-[17px] text-muted-foreground">Introduce el usuario de TikTok que quieres verificar.</p>
            <label htmlFor="tt-user" className="mt-8 block px-1 text-[13px] font-medium text-muted-foreground">Usuario de TikTok</label>
            <div className="mt-2 flex h-[52px] items-center gap-2 rounded-2xl border border-border bg-card px-4 focus-within:border-foreground transition-colors">
              <AtSign className="h-[18px] w-[18px] shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <input id="tt-user" autoFocus autoCapitalize="none" autoCorrect="off" spellCheck={false} value={username} onChange={(e) => { setUsername(e.target.value); setLookupError(null); }} onKeyDown={(e) => { if (e.key === "Enter") void verifyAndContinue(); }} placeholder="tuusuario" className="min-w-0 flex-1 bg-transparent text-[17px] outline-hidden placeholder:text-muted-foreground/60" />
              {valid && <Check className="h-[18px] w-[18px] shrink-0 text-primary" strokeWidth={2.25} />}
            </div>
            <p role={lookupError ? "alert" : undefined} className={`mt-2 px-1 text-[13px] ${(username && !valid) || lookupError ? "text-destructive" : "text-muted-foreground"}`}>
              {username && !valid ? "Usa entre 2 y 24 letras, números, puntos o guiones bajos." : lookupError ?? "Nunca te pediremos tu contraseña."}
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-secondary p-4">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <p className="text-[13px] leading-relaxed text-muted-foreground">Solo usamos tu usuario público para revisar el perfil. Tus datos se tratan de forma confidencial.</p>
            </div>
            <button disabled={!valid || checking} onClick={() => void verifyAndContinue()} className="mt-8 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-foreground text-[17px] font-semibold text-background transition active:scale-[0.98] disabled:opacity-30">
              {checking ? (
                <><Loader2 className="h-[18px] w-[18px] animate-spin" strokeWidth={2} /> Buscando en TikTok…</>
              ) : (
                <>Siguiente <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} /></>
              )}
            </button>
          </section>
        )}

        {step === "plans" && profile && (
          <section className="animate-in fade-in slide-in-from-right-4 duration-300">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Paso 2 de 2</p>
            <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.02em]">Elige tu plan</h2>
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
