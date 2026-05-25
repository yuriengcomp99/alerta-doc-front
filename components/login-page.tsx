"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { LoginView } from "@/components/login-view";
import { ThemeToggle } from "@/components/theme-toggle";
import { Spinner } from "@/components/ui/spinner";
import { getAccessToken, saveAuth } from "@/lib/auth-storage";
import { getErrorMessage } from "@/lib/get-error-message";
import { authService } from "@/services/auth.service";

export function LoginPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    if (getAccessToken()) {
      router.replace("/dashboard");
      return;
    }
    setChecking(false);
  }, [router]);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setLoggingIn(true);
    try {
      const result = await authService.login(email, password);
      saveAuth(result);
      toast.success("Login realizado");
      router.push("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error, "Falha no login"));
    } finally {
      setLoggingIn(false);
    }
  }

  if (checking) {
    return <Spinner label="Carregando…" />;
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-background">
      <header className="sticky top-0 z-20 border-b border-border/80 bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-muted transition hover:bg-surface hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao início
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <LoginView
        email={email}
        password={password}
        loggingIn={loggingIn}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={(e) => void handleLogin(e)}
      />
    </div>
  );
}
