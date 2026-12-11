import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { createServerFn, useServerFn } from "@tanstack/react-start";
import { setResponseHeader, useSession } from "@tanstack/react-start/server";
import {
  ArrowRight,
  BadgeCheck,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  Mail,
  ShieldCheck,
} from "@/components/FlexIcons";

type AdminSession = {
  authenticated: boolean;
  email?: string;
};

type LoginResult = {
  ok: boolean;
  message?: string;
};

function sessionConfig() {
  return {
    password: process.env["SESSION_SECRET"]!,
    name: "verificado-admin",
    maxAge: 60 * 60 * 8,
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "lax" as const,
      path: "/",
    },
  };
}

const getAdminSession = createServerFn({ method: "GET" }).handler(async (): Promise<AdminSession> => {
  setResponseHeader("cache-control", "private, no-store");
  const session = await useSession<{ email?: string }>(sessionConfig());
  return session.data.email
    ? { authenticated: true, email: session.data.email }
    : { authenticated: false };
});

const loginAdmin = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; password: string }) => data)
  .handler(async ({ data }): Promise<LoginResult> => {
    setResponseHeader("cache-control", "private, no-store");
    const expectedEmail = process.env["ADMIN_EMAIL"];
    const expectedPassword = process.env["ADMIN_PASSWORD"];
    const sessionSecret = process.env["SESSION_SECRET"];

    if (!expectedEmail || !expectedPassword || !sessionSecret) {
      return { ok: false, message: "El acceso no está disponible en este momento." };
    }

    const digest = async (value: string) => {
      const bytes = new TextEncoder().encode(value);
      return new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    };
    const matches = async (received: string, expected: string) => {
      const [a, b] = await Promise.all([digest(received), digest(expected)]);
      let difference = a.length ^ b.length;
      for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
        difference |= (a[index] ?? 0) ^ (b[index] ?? 0);
      }
      return difference === 0;
    };

    const [emailMatches, passwordMatches] = await Promise.all([
      matches(data.email.trim().toLowerCase(), expectedEmail.trim().toLowerCase()),
      matches(data.password, expectedPassword),
    ]);

    if (!emailMatches || !passwordMatches) {
      return { ok: false, message: "El correo o la contraseña no son correctos." };
    }

    const session = await useSession<{ email: string }>(sessionConfig());
    await session.update({ email: expectedEmail });
    return { ok: true };
  });

const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  setResponseHeader("cache-control", "private, no-store");
  const session = await useSession<{ email?: string }>(sessionConfig());
  await session.clear();
  return { ok: true };
});

export const Route = createFileRoute("/admin")({
  loader: () => getAdminSession(),
  head: () => ({
    meta: [
      { title: "Administración — Verificado TikTok" },
      { name: "description", content: "Acceso privado al panel de administración de Verificado TikTok." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Administración — Verificado TikTok" },
      { property: "og:description", content: "Acceso privado al panel de administración de Verificado TikTok." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const session = Route.useLoaderData();
  return session.authenticated ? <AdminPanel email={session.email ?? ""} /> : <AdminLogin />;
}

function AdminLogin() {
  const router = useRouter();
  const login = useServerFn(loginAdmin);
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);

    try {
      const result = await login({
        data: {
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
        },
      });
      if (!result.ok) {
        setError(result.message ?? "No se pudo iniciar sesión.");
        return;
      }
      await router.invalidate();
    } catch {
      setError("No se pudo conectar. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-5 py-12 text-foreground">
      <div className="w-full max-w-sm">
        <Link to="/" className="mx-auto flex w-fit items-center gap-2 text-[13px] font-medium text-muted-foreground transition-opacity hover:opacity-70">
          <BadgeCheck className="h-5 w-5 text-foreground" strokeWidth={1.75} />
          Verificado TikTok
        </Link>

        <section className="mt-8 rounded-[28px] border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-background">
            <LockKeyhole className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <p className="mt-7 text-[12px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Acceso privado</p>
          <h1 className="mt-2 text-[30px] font-semibold tracking-[-0.03em]">Administración</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Introduce tus datos para acceder al panel.</p>

          <form className="mt-8" onSubmit={handleSubmit}>
            <label htmlFor="admin-email" className="block px-1 text-[13px] font-medium text-muted-foreground">Correo electrónico</label>
            <div className="mt-2 flex h-[52px] items-center gap-3 rounded-2xl border border-border bg-background px-4 transition-colors focus-within:border-foreground">
              <Mail className="h-[18px] w-[18px] shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <input
                id="admin-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                required
                placeholder="correo@ejemplo.com"
                className="min-w-0 flex-1 bg-transparent text-[16px] outline-hidden placeholder:text-muted-foreground/50"
              />
            </div>

            <label htmlFor="admin-password" className="mt-5 block px-1 text-[13px] font-medium text-muted-foreground">Contraseña</label>
            <div className="mt-2 flex h-[52px] items-center gap-3 rounded-2xl border border-border bg-background px-4 transition-colors focus-within:border-foreground">
              <LockKeyhole className="h-[18px] w-[18px] shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                placeholder="Tu contraseña"
                className="min-w-0 flex-1 bg-transparent text-[16px] outline-hidden placeholder:text-muted-foreground/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary"
              >
                {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
              </button>
            </div>

            <div aria-live="polite" className="min-h-6 pt-2">
              {error && <p className="px-1 text-[13px] text-destructive">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={pending}
              className="mt-4 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-foreground text-[16px] font-semibold text-background transition active:scale-[0.98] disabled:opacity-50"
            >
              {pending ? "Comprobando…" : "Iniciar sesión"}
              {!pending && <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />}
            </button>
          </form>
        </section>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-[12px] text-muted-foreground">
          <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
          Conexión privada y sesión protegida
        </p>
      </div>
    </main>
  );
}

function AdminPanel({ email }: { email: string }) {
  const router = useRouter();
  const logout = useServerFn(logoutAdmin);
  const [pending, setPending] = useState(false);

  async function handleLogout() {
    setPending(true);
    try {
      await logout();
      await router.invalidate();
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="min-h-dvh bg-background px-5 py-8 text-foreground">
      <div className="mx-auto w-full max-w-3xl">
        <header className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-[14px] font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background">
              <BadgeCheck className="h-5 w-5" strokeWidth={1.75} />
            </span>
            Verificado TikTok
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={pending}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-[13px] font-medium transition-colors hover:bg-secondary disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
            {pending ? "Saliendo…" : "Cerrar sesión"}
          </button>
        </header>

        <section className="mt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-medium text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-foreground" strokeWidth={1.75} />
            Sesión protegida
          </div>
          <h1 className="mt-5 text-[36px] font-semibold tracking-[-0.035em] sm:text-[44px]">Panel de administración</h1>
          <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-muted-foreground">Tu acceso privado está activo. Este espacio queda preparado para las herramientas que quieras añadir después.</p>
        </section>

        <section className="mt-10 overflow-hidden rounded-[24px] border border-border bg-card shadow-[var(--shadow-card)]">
          <div className="border-b border-border p-5 sm:p-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Cuenta de administrador</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                <Mail className="h-5 w-5 text-muted-foreground" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium">{email}</p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">Acceso de administrador</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-[15px] font-medium">Todo listo para continuar</p>
              <p className="mt-1 text-[13px] text-muted-foreground">Podrás gestionar aquí las próximas funciones del servicio.</p>
            </div>
            <Link to="/" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-2xl bg-foreground px-5 text-[14px] font-semibold text-background transition active:scale-[0.98]">
              Ver sitio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
