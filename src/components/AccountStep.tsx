import { ArrowRight, AtSign, BadgeCheck, Check, CircleCheck, Heart, Loader2, Search, Users, X } from "@/components/FlexIcons";
import { Button } from "@/components/ui/button";
import { formatExactCount, formatProfileCount, type TikTokProfile } from "@/lib/tiktok-profile";

type AccountStepProps = {
  username: string;
  valid: boolean;
  checking: boolean;
  error: string | null;
  profile: TikTokProfile | null;
  onUsernameChange: (value: string) => void;
  onSearch: () => void;
  onConfirm: () => void;
  onChangeAccount: () => void;
};

export function AccountStep({ username, valid, checking, error, profile, onUsernameChange, onSearch, onConfirm, onChangeAccount }: AccountStepProps) {
  return (
    <section className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 duration-300" aria-busy={checking}>
      <div className="flex items-center gap-2 text-[12px] font-medium text-muted-foreground">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-foreground/15 bg-card text-[11px] text-foreground shadow-[var(--shadow-card)]">02</span>
        <span>IDENTIFICA TU PERFIL</span>
      </div>
      <h2 className="mt-5 text-[34px] font-semibold leading-tight">Tu cuenta</h2>
      <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-muted-foreground">
        {profile ? "Confirma que este es el perfil que quieres utilizar." : "Cada cuenta tiene su propia historia. Empecemos por la tuya."}
      </p>

      {!profile && (
        <form className="mt-8" onSubmit={(event) => { event.preventDefault(); if (valid && !checking) onSearch(); }}>
          <label htmlFor="tt-user" className="mb-2.5 block text-[13px] font-medium">Usuario de TikTok</label>
          <div className={`flex h-[60px] items-center gap-3 rounded-xl border bg-card px-4 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 ${error ? "border-destructive" : "border-border"}`}>
            <AtSign className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.6} />
            <input id="tt-user" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} disabled={checking} value={username} onChange={(event) => onUsernameChange(event.target.value)} placeholder="tuusuario" aria-invalid={Boolean(error || (username && !valid))} aria-describedby="account-hint" className="min-w-0 flex-1 bg-transparent text-[17px] outline-hidden placeholder:text-muted-foreground/60 disabled:opacity-60" />
            {username && !checking && <Button type="button" variant="ghost" size="icon" aria-label="Borrar usuario" className="h-8 w-8 shrink-0 rounded-full text-muted-foreground" onClick={() => onUsernameChange("")}><X /></Button>}
            {checking && <Loader2 className="h-5 w-5 shrink-0 motion-safe:animate-spin text-primary" />}
          </div>
          <p id="account-hint" role={error ? "alert" : undefined} className={`mt-3 min-h-10 text-[13px] leading-relaxed ${error || (username && !valid) ? "text-destructive" : "text-muted-foreground"}`}>
            {username && !valid ? "Usa entre 2 y 24 letras, números, puntos o guiones bajos." : error ?? "Solo tu usuario público. No necesitamos tu contraseña."}
          </p>

          {checking ? (
            <div role="status" aria-live="polite" className="mt-5 border-y border-border py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10"><Search className="h-5 w-5 text-primary" strokeWidth={1.6} /></div>
                <div className="min-w-0"><p className="text-[14px] font-semibold">Buscando tu perfil</p><p className="mt-1 break-all text-[13px] text-muted-foreground">@{username.replace(/^@+/, "").trim()}</p></div>
              </div>
              <div aria-hidden="true" className="mt-5 space-y-2.5 motion-safe:animate-pulse"><div className="h-2 w-3/4 rounded-full bg-secondary" /><div className="h-2 w-1/2 rounded-full bg-secondary" /></div>
              <p className="mt-4 text-[12px] text-muted-foreground">Consultando los datos públicos de TikTok…</p>
            </div>
          ) : (
            <div className="mt-5 flex items-center gap-3 border-y border-border py-5 text-[13px] text-muted-foreground">
              <Users className="h-5 w-5 shrink-0" strokeWidth={1.6} />
              <p className="leading-relaxed">Perfil, biografía y estadísticas públicas de tu cuenta.</p>
            </div>
          )}

          <Button type="submit" disabled={!valid || checking} className="mt-7 h-[54px] w-full rounded-xl bg-foreground text-[16px] font-semibold text-background hover:bg-foreground/90">
            {checking ? <><Loader2 className="motion-safe:animate-spin" /> Buscando en TikTok…</> : <><Search /> {error ? "Volver a buscar" : "Buscar mi cuenta"}<ArrowRight className="ml-auto" /></>}
          </Button>
        </form>
      )}

      {profile && (
        <div className="mt-7 motion-safe:animate-in motion-safe:fade-in duration-300">
          <div role="status" className="mb-5 flex items-center gap-2 text-[13px] font-medium text-primary"><CircleCheck className="h-4 w-4" /> Cuenta encontrada en TikTok</div>
          <div className="border-y border-border py-6">
            <div className="flex items-center gap-4">
              <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary text-[26px] font-semibold uppercase">
                {profile.username.charAt(0)}
                {profile.avatarUrl && <img src={profile.avatarUrl} alt={`Foto de ${profile.displayName}`} referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true; }} />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5"><h3 className="min-w-0 break-words text-[21px] font-semibold leading-tight">{profile.displayName}</h3>{profile.verified && <BadgeCheck className="h-5 w-5 shrink-0 text-verified" aria-label="Verificado en TikTok" />}</div>
                <p className="mt-1 break-all text-[14px] text-muted-foreground">@{profile.username}</p>
              </div>
            </div>
            {profile.biography && <p className="mt-5 whitespace-pre-line break-words text-[14px] leading-relaxed text-muted-foreground">{profile.biography}</p>}
            <dl className="mt-6 grid grid-cols-3 divide-x divide-border">
              {([[profile.followers, "Seguidores"], [profile.following, "Siguiendo"], [profile.likes, "Me gusta"]] as const).map(([value, label]) => (
                <div key={label} className="min-w-0 px-2 text-center" title={formatExactCount(value)}><dd className="text-[18px] font-semibold tabular-nums" aria-label={`${formatExactCount(value)} ${label}`}>{formatProfileCount(value)}</dd><dt className="mt-1 text-[11px] text-muted-foreground">{label}</dt></div>
              ))}
            </dl>
            <p className="mt-5 flex items-center justify-center gap-1.5 text-[12px] text-muted-foreground"><Heart className="h-3.5 w-3.5" strokeWidth={1.6} /> {formatExactCount(profile.videos)} videos publicados</p>
          </div>
          <Button onClick={onConfirm} className="mt-7 h-[54px] w-full rounded-xl bg-foreground text-[16px] font-semibold text-background hover:bg-foreground/90"><Check /> Sí, esta es mi cuenta <ArrowRight className="ml-auto" /></Button>
          <Button variant="ghost" onClick={onChangeAccount} className="mt-2 h-11 w-full text-[13px] text-muted-foreground">Buscar otra cuenta</Button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">Encontrar tu perfil no implica que TikTok apruebe su verificación.</p>
        </div>
      )}
    </section>
  );
}