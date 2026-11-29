import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  BadgeCheck, ChevronLeft, ArrowRight, Check, AtSign, ShieldCheck, Clock, Sparkles,
  Headphones, LineChart, UserRound, Lock, type LucideIcon,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verificado TikTok — Planes de verificación" },
      { name: "description", content: "Servicio profesional de preparación y gestión de verificación para cuentas de TikTok." },
      { property: "og:title", content: "Verificado TikTok" },
      { property: "og:description", content: "Servicio profesional de preparación y gestión de verificación para cuentas de TikTok." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Step = "welcome" | "user" | "plans";
type Feature = { icon: LucideIcon; text: string };
type Plan = { id: string; name: string; tagline: string; price: string; delivery: string; popular?: boolean; features: Feature[] };

const plans: Plan[] = [
  {
    id: "esencial", name: "Esencial", tagline: "Prepara tu perfil para la solicitud.", price: "9,99", delivery: "7 días hábiles",
    features: [
      { icon: UserRound, text: "Auditoría completa del perfil" },
      { icon: ShieldCheck, text: "Checklist de requisitos oficiales" },
      { icon: Sparkles, text: "Guía de solicitud paso a paso" },
      { icon: Headphones, text: "Soporte por email" },
    ],
  },
  {
    id: "profesional", name: "Profesional", tagline: "Gestión completa de tu solicitud.", price: "24,99", delivery: "72 horas", popular: true,
    features: [
      { icon: UserRound, text: "Todo lo incluido en Esencial" },
      { icon: Sparkles, text: "Optimización de bio, foto y enlaces" },
      { icon: ShieldCheck, text: "Preparación y envío de la solicitud" },
      { icon: Clock, text: "Revisión prioritaria" },
      { icon: Headphones, text: "Soporte por chat" },
    ],
  },
  {
    id: "elite", name: "Élite", tagline: "Acompañamiento personal de principio a fin.", price: "49,99", delivery: "24 horas",
    features: [
      { icon: UserRound, text: "Todo lo incluido en Profesional" },
      { icon: LineChart, text: "Plan de crecimiento y autoridad" },
      { icon: Sparkles, text: "Gestor personal dedicado" },
      { icon: ShieldCheck, text: "Reenvío ilimitado de solicitudes" },
      { icon: Headphones, text: "Soporte prioritario 24/7" },
    ],
  },
];

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary">
      <Icon className="h-[15px] w-[15px] text-foreground" strokeWidth={1.75} />
    </span>
  );
}

function Index() {
  const [step, setStep] = useState<Step>("welcome");
  const [username, setUsername] = useState("");
  const [selected, setSelected] = useState("profesional");
  const [accepted, setAccepted] = useState(false);
  const clean = username.replace(/^@+/, "").trim();
  const valid = /^[a-zA-Z0-9._]{2,24}$/.test(clean);
  const plan = plans.find((p) => p.id === selected);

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
              <input id="tt-user" autoFocus autoCapitalize="none" autoCorrect="off" spellCheck={false} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="tuusuario" className="min-w-0 flex-1 bg-transparent text-[17px] outline-hidden placeholder:text-muted-foreground/60" />
              {valid && <Check className="h-[18px] w-[18px] shrink-0 text-primary" strokeWidth={2.25} />}
            </div>
            <p className={`mt-2 px-1 text-[13px] ${username && !valid ? "text-destructive" : "text-muted-foreground"}`}>
              {username && !valid ? "Usa entre 2 y 24 letras, números, puntos o guiones bajos." : "Nunca te pediremos tu contraseña."}
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-secondary p-4">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <p className="text-[13px] leading-relaxed text-muted-foreground">Solo usamos tu usuario público para revisar el perfil. Tus datos se tratan de forma confidencial.</p>
            </div>
            <button disabled={!valid} onClick={() => setStep("plans")} className="mt-8 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-foreground text-[17px] font-semibold text-background transition active:scale-[0.98] disabled:opacity-30">
              Siguiente <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
          </section>
        )}

        {step === "plans" && (
          <section className="animate-in fade-in slide-in-from-right-4 duration-300">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Paso 2 de 2</p>
            <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.02em]">Elige tu plan</h2>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold uppercase text-background">{clean.charAt(0)}</span>
              <span className="text-[14px] font-medium">@{clean}</span>
            </div>

            <div className="mt-8 space-y-3" role="radiogroup" aria-label="Planes">
              {plans.map((p) => {
                const on = p.id === selected;
                return (
                  <button key={p.id} role="radio" aria-checked={on} onClick={() => setSelected(p.id)}
                    className={`block w-full rounded-[22px] border bg-card p-5 text-left transition-all ${on ? "border-foreground shadow-[var(--shadow-card)]" : "border-border"}`}>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-[19px] font-semibold tracking-tight">{p.name}</h3>
                          {p.popular && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">Recomendado</span>}
                        </div>
                        <p className="mt-0.5 text-[14px] text-muted-foreground">{p.tagline}</p>
                      </div>
                      <span className={`mt-1 flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.5px] ${on ? "border-foreground bg-foreground" : "border-border"}`}>
                        {on && <Check className="h-3 w-3 text-background" strokeWidth={3} />}
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[34px] font-semibold tracking-[-0.03em]">{p.price} €</span>
                      <span className="text-[13px] text-muted-foreground">pago único</span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.75} /> Entrega en {p.delivery}
                    </div>
                    {on && (
                      <ul className="mt-5 space-y-2.5 border-t border-border pt-5 animate-in fade-in duration-300">
                        {p.features.map((f) => (
                          <li key={f.text} className="flex items-center gap-3 text-[15px]"><IconTile icon={f.icon} />{f.text}</li>
                        ))}
                      </ul>
                    )}
                  </button>
                );
              })}
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 px-1">
              <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-foreground" />
              <span className="text-[13px] leading-relaxed text-muted-foreground">
                He leído y acepto los <Link to="/terminos" className="text-foreground underline underline-offset-2">Términos y condiciones</Link> y entiendo que la verificación final la decide TikTok.
              </span>
            </label>

            <div className="sticky bottom-4 mt-6">
              <button data-plan={selected} disabled={!accepted} className="h-[52px] w-full rounded-2xl bg-foreground text-[17px] font-semibold text-background shadow-[var(--shadow-card)] transition active:scale-[0.98] disabled:opacity-30">
                Pagar {plan?.price} €
              </button>
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-[12px] text-muted-foreground">
              <Lock className="h-3 w-3" strokeWidth={2} /> Pago cifrado y seguro
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
