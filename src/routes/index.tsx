import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, ChevronLeft, ArrowRight, Check, AtSign } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Verificado TikTok — Planes de verificación" },
      { name: "description", content: "Elige tu plan de verificación para tu cuenta de TikTok." },
      { property: "og:title", content: "Verificado TikTok" },
      { property: "og:description", content: "Elige tu plan de verificación para tu cuenta de TikTok." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Step = "welcome" | "user" | "plans";

const plans = [
  { id: "basico", name: "Básico", price: "9,99", period: "pago único", desc: "Para empezar a destacar.", features: ["Revisión del perfil", "Insignia de verificado", "Soporte por email", "Entrega en 7 días"] },
  { id: "pro", name: "Pro", price: "24,99", period: "pago único", desc: "El más elegido por creadores.", popular: true, features: ["Todo lo del plan Básico", "Revisión prioritaria", "Optimización del perfil", "Soporte por chat", "Entrega en 72 horas"] },
  { id: "premium", name: "Premium", price: "49,99", period: "pago único", desc: "Máxima atención y rapidez.", features: ["Todo lo del plan Pro", "Gestor personal dedicado", "Asesoría de crecimiento", "Soporte 24/7", "Entrega en 24 horas"] },
];

function Index() {
  const [step, setStep] = useState<Step>("welcome");
  const [username, setUsername] = useState("");
  const clean = username.replace(/^@+/, "").trim();
  const valid = /^[a-zA-Z0-9._]{2,24}$/.test(clean);

  return (
    <main className="ios-bg min-h-dvh px-5 py-10 text-foreground">
      <div className="mx-auto w-full max-w-md">
        {step !== "welcome" && (
          <button onClick={() => setStep(step === "plans" ? "user" : "welcome")} className="mb-6 inline-flex items-center gap-1 text-[17px] text-primary">
            <ChevronLeft className="h-5 w-5" /> Atrás
          </button>
        )}

        {step === "welcome" && (
          <section className="flex min-h-[80dvh] flex-col items-center justify-center text-center animate-in fade-in duration-500">
            <div className="glass mb-8 flex h-24 w-24 items-center justify-center rounded-[28px]">
              <BadgeCheck className="h-12 w-12 text-primary" strokeWidth={1.6} />
            </div>
            <h1 className="text-[40px] font-semibold leading-tight tracking-tight">Verificado TikTok</h1>
            <p className="mt-3 max-w-xs text-[17px] text-muted-foreground">Destaca tu perfil con la insignia de verificado en pocos pasos.</p>
            <button onClick={() => setStep("user")} className="mt-12 h-14 w-full rounded-full bg-primary text-[17px] font-semibold text-primary-foreground shadow-[var(--shadow-soft)] active:scale-[0.98] transition">
              Comenzar
            </button>
          </section>
        )}

        {step === "user" && (
          <section className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-[34px] font-semibold tracking-tight">Tu usuario</h2>
            <p className="mt-2 text-[17px] text-muted-foreground">Introduce tu nombre de usuario de TikTok.</p>
            <label htmlFor="tt-user" className="sr-only">Usuario de TikTok</label>
            <div className="glass mt-8 flex h-14 items-center gap-2 rounded-2xl px-4">
              <AtSign className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input id="tt-user" autoFocus autoCapitalize="none" autoCorrect="off" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="usuario" className="min-w-0 flex-1 bg-transparent text-[17px] outline-hidden placeholder:text-muted-foreground" />
            </div>
            {username && !valid && <p className="mt-2 px-1 text-sm text-destructive">Usa entre 2 y 24 letras, números, puntos o guiones bajos.</p>}
            <button disabled={!valid} onClick={() => setStep("plans")} className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-[17px] font-semibold text-primary-foreground transition active:scale-[0.98] disabled:opacity-40">
              Siguiente <ArrowRight className="h-5 w-5" />
            </button>
          </section>
        )}

        {step === "plans" && (
          <section className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-[34px] font-semibold tracking-tight">Elige tu plan</h2>
            <p className="mt-2 text-[17px] text-muted-foreground">Para <span className="font-medium text-foreground">@{clean}</span></p>
            <div className="mt-8 space-y-4">
              {plans.map((p) => (
                <article key={p.id} className={`glass rounded-[28px] p-6 ${p.popular ? "ring-2 ring-primary" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[22px] font-semibold">{p.name}</h3>
                      <p className="text-[15px] text-muted-foreground">{p.desc}</p>
                    </div>
                    {p.popular && <span className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Popular</span>}
                  </div>
                  <p className="mt-4"><span className="text-[36px] font-semibold tracking-tight">{p.price} €</span> <span className="text-[15px] text-muted-foreground">{p.period}</span></p>
                  <ul className="mt-4 space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[15px]"><Check className="h-4 w-4 shrink-0 text-primary" />{f}</li>
                    ))}
                  </ul>
                  <button data-plan={p.id} className={`mt-6 h-12 w-full rounded-full text-[17px] font-semibold transition active:scale-[0.98] ${p.popular ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                    Pagar
                  </button>
                </article>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">Pago seguro. Puedes cancelar antes de la entrega.</p>
          </section>
        )}
      </div>
    </main>
  );
}
