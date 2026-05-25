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

export function LoginView({
  email,
  password,
  loggingIn,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: LoginViewProps) {
  return (
    <div className="flex min-h-full flex-1">
      <aside className="relative hidden w-[45%] overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-800 lg:flex lg:flex-col lg:justify-between lg:p-12">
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

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-8">
        <div className="mb-8 flex items-center gap-3 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-teal-600/25">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold text-foreground">Alerta Doc</span>
        </div>

        <form
          onSubmit={onSubmit}
          className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl shadow-slate-200/50 sm:p-10"
        >
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Bem-vindo de volta
            </h1>
            <p className="mt-2 text-sm text-muted">
              Entre com seu e-mail e senha para acessar seus documentos.
            </p>
          </div>

          <div className="space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">E-mail</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full rounded-xl border border-border bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Senha</span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </label>
          </div>

          <button
            type="submit"
            disabled={loggingIn}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/30 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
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
