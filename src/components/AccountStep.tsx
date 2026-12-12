import { useRef } from "react";
import { ArrowRight, AtSign, BadgeCheck, Check, CircleCheck, Heart, RotateCcw, Search, UserPlus, Users, Video, X } from "@/components/FlexIcons";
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
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <section className="identity-flow" aria-busy={checking} aria-label="Identifica tu perfil">
      <div className="flex items-center justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        <span>02 / Identifica tu perfil</span>
        <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-primary" />{checking ? "Buscando" : profile ? "Encontrado" : "Tu identidad"}</span>
      </div>
      <div aria-hidden="true" className={`identity-emblem ${checking ? "is-searching" : ""} ${profile ? "is-found" : ""}`}>
        <svg viewBox="0 0 180 140" className="h-full w-full overflow-visible">
          <ellipse className="identity-orbit orbit-one" cx="90" cy="70" rx="71" ry="39" />
          <ellipse className="identity-orbit orbit-two" cx="90" cy="70" rx="71" ry="39" transform="rotate(-55 90 70)" />
          <ellipse className="identity-orbit orbit-three" cx="90" cy="70" rx="71" ry="39" transform="rotate(55 90 70)" />
          <circle className="identity-satellite" cx="161" cy="70" r="3" />
        </svg>
        <span className="identity-emblem-core">{profile ? <Check className="h-8 w-8" /> : <AtSign className="h-8 w-8" />}</span>
      </div>
      <div className="identity-intro">
        <h2 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[40px]">{profile ? "Este es tu perfil." : <>Tu cuenta.<br /><span className="text-muted-foreground">Tu punto de partida.</span></>}</h2>
        <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-muted-foreground">{profile ? "Revisa los detalles. Tú decides si continuamos con esta cuenta." : "Un usuario es todo lo que necesitamos para encontrar tu historia en TikTok."}</p>
      </div>
      {!profile && (
        <form className="mt-8" onSubmit={(event) => { event.preventDefault(); if (valid && !checking) onSearch(); }}>
          <label htmlFor="tt-user" className="mb-3 block text-[12px] font-medium">Usuario de TikTok</label>
          <div className={`identity-input flex h-16 items-center gap-3 rounded-2xl border bg-background/60 px-4 ${error ? "border-destructive" : "border-input"}`}>
            <AtSign className="h-5 w-5 shrink-0 text-muted-foreground" />
            <input ref={inputRef} id="tt-user" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} disabled={checking} value={username} onChange={(event) => onUsernameChange(event.target.value)} placeholder="tuusuario" aria-invalid={Boolean(error || (username && !valid))} aria-describedby="account-hint" className="min-w-0 flex-1 bg-transparent text-[17px] outline-hidden placeholder:text-muted-foreground/60 disabled:opacity-60" />
            {username && !checking && <Button type="button" variant="ghost" size="icon" aria-label="Borrar usuario" className="h-8 w-8 shrink-0 rounded-full text-muted-foreground" onClick={() => { onUsernameChange(""); inputRef.current?.focus(); }}><X /></Button>}
          </div>
          <p id="account-hint" role={error ? "alert" : undefined} className={`mt-3 min-h-10 text-[12px] leading-relaxed ${error || (username && !valid) ? "text-destructive" : "text-muted-foreground"}`}>
            {username && !valid ? "Usa entre 2 y 24 letras, números, puntos o guiones bajos." : error ?? "Solo tu usuario público. No necesitamos tu contraseña."}
          </p>
          {checking ? (
            <div role="status" aria-live="polite" className="identity-result relative mt-4 overflow-hidden rounded-2xl border border-border bg-background/40 p-5">
              <div aria-hidden="true" className="identity-scan" />
              <div className="relative flex items-center gap-3"><Search className="h-5 w-5 shrink-0" /><div className="min-w-0"><p className="text-[14px] font-medium">Buscando tu perfil</p><p className="mt-1 break-all text-[12px] text-muted-foreground">@{username.replace(/^@+/, "").trim()}</p></div></div>
              <p className="relative mt-4 text-[12px] leading-relaxed text-muted-foreground">Consultando los datos públicos de TikTok…</p>
            </div>
          ) : (
            <div className="mt-4 flex items-start gap-3 text-[12px] leading-relaxed text-muted-foreground"><Users className="mt-0.5 h-4 w-4 shrink-0" /><p>Nombre, foto, biografía y estadísticas.<br />Tu perfil real, sin datos inventados.</p></div>
          )}
          <Button type="submit" disabled={!valid || checking} className="identity-action group mt-7 h-14 w-full rounded-full bg-primary px-5 text-[14px] font-semibold text-primary-foreground hover:bg-primary/90">
            <span>{checking ? "Buscando en TikTok…" : error ? "Volver a buscar" : "Buscar mi cuenta"}</span><span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/10">{error ? <RotateCcw className="h-4 w-4" /> : checking ? <Search className="h-4 w-4" /> : <ArrowRight className="h-4 w-4 transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none group-hover:translate-x-0.5" />}</span>
          </Button>
          <div aria-hidden="true" className="mt-6 flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.14em] text-muted-foreground"><span className="text-foreground">01 Buscar</span><span className="h-px w-5 bg-border" /><span>02 Confirmar</span><span className="h-px w-5 bg-border" /><span>03 Elegir</span></div>
        </form>
      )}
      {profile && (
        <div className="identity-result mt-7">
          <div role="status" className="mb-5 flex items-center gap-2 text-[12px] font-medium text-primary"><CircleCheck className="h-4 w-4" /> Cuenta encontrada en TikTok</div>
          <div className="rounded-3xl border border-border bg-background/50 p-5">
            <div className="flex items-center gap-4">
              <div className="identity-avatar relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary text-[26px] font-semibold uppercase">
                {profile.username.charAt(0)}
                {profile.avatarUrl && <img src={profile.avatarUrl} width={72} height={72} loading="lazy" alt={`Foto de ${profile.displayName}`} referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true; }} />}
              </div>
              <div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><h3 className="min-w-0 break-words text-[21px] font-semibold leading-tight">{profile.displayName}</h3>{profile.verified && <BadgeCheck className="h-5 w-5 shrink-0 text-verified" aria-label="Verificado en TikTok" />}</div><p className="mt-1 break-all text-[13px] text-muted-foreground">@{profile.username}</p></div>
            </div>
            {profile.biography && <p className="mt-5 whitespace-pre-line break-words text-[13px] leading-relaxed text-muted-foreground">{profile.biography}</p>}
            <dl className="mt-6 grid grid-cols-3 gap-1 border-t border-border pt-5">
              {([[profile.followers, "Seguidores", Users], [profile.following, "Siguiendo", UserPlus], [profile.likes, "Me gusta", Heart]] as const).map(([value, label, Icon]) => (
                <div key={label} className="identity-stat min-w-0 text-center" title={formatExactCount(value)}><Icon className="mx-auto mb-3 h-5 w-5 text-muted-foreground" /><dd className="text-[17px] font-semibold tabular-nums" aria-label={`${formatExactCount(value)} ${label}`}>{formatProfileCount(value)}</dd><dt className="mt-1 text-[10px] text-muted-foreground">{label}</dt></div>
              ))}
            </dl>
            <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground"><Video className="h-4 w-4" /> {formatExactCount(profile.videos)} videos publicados</p>
          </div>
          <Button onClick={onConfirm} className="identity-action mt-7 h-14 w-full rounded-full bg-primary text-[14px] font-semibold text-primary-foreground hover:bg-primary/90"><Check /> Sí, esta es mi cuenta <ArrowRight className="ml-auto" /></Button>
          <Button variant="ghost" onClick={onChangeAccount} className="mt-2 h-11 w-full text-[13px] text-muted-foreground"><RotateCcw className="h-4 w-4" /> Buscar otra cuenta</Button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">Encontrar tu perfil no implica que TikTok apruebe su verificación.</p>
        </div>
      )}
    </section>
  );
}
