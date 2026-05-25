import {
  BellRing,
  FileCheck2,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

type LoginViewProps = {
  email: string;
  password: string;
  loggingIn: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
};

const inputClass =
  "w-full rounded-xl border border-border bg-surface/60 py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/20";

export function LoginView({
  email,
  password,
  loggingIn,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: LoginViewProps) {
  return (
    <div className="flex min-h-full flex-1 bg-background">
      <aside className="relative hidden w-[42%] overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-800 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-cyan-400/20 blur-2xl" />

        <div className="relative flex items-center gap-3 text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm ring-1 ring-white/30">
            <ShieldCheck className="h-6 w-6" strokeWidth={2} />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">Alerta Doc</p>
            <p className="text-sm text-teal-100">Gestão inteligente de documentos</p>
          </div>
        </div>

        <div className="relative space-y-8">
          <h2 className="max-w-sm text-3xl font-semibold leading-tight text-white">
            Nunca perca o prazo de um documento importante.
          </h2>
          <ul className="space-y-4">
            <Feature icon={FileCheck2} text="Organize contratos, certidões e anexos em um só lugar" />
            <Feature icon={BellRing} text="Receba alertas antes do vencimento" />
            <Feature icon={ShieldCheck} text="Acesso seguro com autenticação" />
          </ul>
        </div>

        <p className="relative text-xs text-teal-200/80">© Alerta Doc</p>
      </aside>

      <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(13,148,136,0.06),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.08),transparent_55%)]" />

        <div className="relative mb-8 flex items-center gap-3 lg:hidden">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-teal-600/25">
            <ShieldCheck className="h-5 w-5" strokeWidth={2} />
          </div>
          <div>
            <span className="text-xl font-semibold text-foreground">Alerta Doc</span>
            <p className="text-xs text-muted">Acesse sua conta</p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-slate-200/40 dark:shadow-black/30"
        >
          <div className="border-b border-border bg-gradient-to-r from-teal-50/90 to-cyan-50/50 px-8 py-6 dark:from-teal-950/50 dark:to-cyan-950/30 sm:px-10">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Bem-vindo de volta
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              Entre com seu e-mail e senha para acessar seus documentos.
            </p>
          </div>

          <div className="space-y-5 px-8 py-8 sm:px-10">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-foreground/80">
                E-mail
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder="seu@email.com"
                  className={inputClass}
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-foreground/80">
                Senha
              </span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/25 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Entrando…
                </>
              ) : (
                "Entrar"
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, text }: { icon: typeof FileCheck2; text: string }) {
  return (
    <li className="flex items-start gap-3 text-teal-50">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <span className="text-sm leading-relaxed">{text}</span>
    </li>
  );
}
