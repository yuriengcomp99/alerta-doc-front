"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BellRing,
  CalendarClock,
  FileStack,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { getAccessToken } from "@/lib/auth-storage";

const FEATURES = [
  {
    icon: FileStack,
    title: "Centralize documentos",
    description: "Contratos, certidões e anexos organizados em um único painel.",
  },
  {
    icon: CalendarClock,
    title: "Controle de validade",
    description: "Cadastre datas de vencimento e acompanhe o que expira em breve.",
  },
  {
    icon: BellRing,
    title: "Alertas inteligentes",
    description: "Notificações in-app quando um documento está perto do prazo.",
  },
  {
    icon: ShieldCheck,
    title: "Acesso seguro",
    description: "Login protegido e sessão com renovação automática de tokens.",
  },
] as const;

const STEPS = [
  { icon: Upload, label: "Envie o arquivo" },
  { icon: CalendarClock, label: "Defina a validade" },
  { icon: BellRing, label: "Receba o alerta" },
] as const;

export function LandingPage() {
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    setHasSession(!!getAccessToken());
  }, []);

  return (
    <div className="min-h-full bg-background">
      <header className="border-b border-border/80 bg-card/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-teal-600/25">
              <ShieldCheck className="h-5 w-5" strokeWidth={2} />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Alerta Doc
            </span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-foreground"
            >
              Entrar
            </Link>
            <Link
              href={hasSession ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md shadow-teal-600/25 transition hover:bg-primary-hover"
            >
              {hasSession ? (
                <>
                  <LayoutDashboard className="h-4 w-4" />
                  Painel
                </>
              ) : (
                <>
                  Começar
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(13,148,136,0.08),transparent_55%)]" />
          <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-cyan-200/25 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-muted px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200/60">
                <Sparkles className="h-3.5 w-3.5" />
                Gestão de documentos com alertas
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Nunca mais perca o{" "}
                <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  prazo
                </span>{" "}
                de um documento
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                O Alerta Doc ajuda você a armazenar arquivos importantes, acompanhar
                vencimentos e receber notificações antes que seja tarde demais.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/login"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:bg-primary-hover sm:w-auto"
                >
                  Criar conta / Entrar
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={hasSession ? "/dashboard" : "/login"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-slate-50 sm:w-auto"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Ver painel
                </Link>
              </div>
            </div>

            <div className="mx-auto mt-16 flex max-w-lg flex-wrap items-center justify-center gap-6 sm:gap-10">
              {STEPS.map((step, i) => (
                <div key={step.label} className="flex flex-col items-center gap-2">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-card shadow-md ring-1 ring-border">
                    <step.icon className="h-7 w-7 text-primary" strokeWidth={1.75} />
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-muted">{step.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-card px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Tudo que você precisa em um só lugar
              </h2>
              <p className="mt-3 text-muted">
                Simples de usar, pensado para quem precisa de controle sem complicação.
              </p>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((feature) => (
                <li
                  key={feature.title}
                  className="rounded-2xl border border-border bg-background p-6 transition hover:border-teal-200/60 hover:shadow-md hover:shadow-teal-900/5"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-muted text-primary">
                    <feature.icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-800 p-8 text-center shadow-xl shadow-teal-900/20 sm:p-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <BellRing className="h-8 w-8 text-white" strokeWidth={2} />
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Pronto para organizar seus documentos?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-teal-100 sm:text-base">
              Acesse o painel, cadastre seus arquivos e deixe o Alerta Doc cuidar dos
              lembretes por você.
            </p>
            <Link
              href="/login"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-teal-800 shadow-lg transition hover:bg-teal-50"
            >
              Acessar agora
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-xs text-muted sm:px-6">
        <p>© {new Date().getFullYear()} Alerta Doc — alertas de documentos</p>
      </footer>
    </div>
  );
}
