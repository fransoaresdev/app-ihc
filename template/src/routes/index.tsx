import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, GraduationCap, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import { Brand } from "@/components/app-shell";
import { Badge, Button, Field, Notice } from "@/components/app-ui";
import { demoAccounts, type DemoAccount } from "@/lib/demo-data";
import { getAccountByCredentials, useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: appMeta(
      "Entrar",
      "Acesse o protótipo colaborativo da UEMA com contas de aluno, professor ou administrador.",
    ),
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useDemo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  function enter(account: DemoAccount) {
    login(account);
    setError("");
    if (account.role === "admin") {
      navigate({ to: "/admin/solicitacoes" });
    } else {
      navigate({ to: "/turmas" });
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const account = getAccountByCredentials(email, password);
    if (!account) {
      setError("E-mail ou senha inválidos. Confira os dados ou use uma conta de demonstração.");
      return;
    }
    enter(account);
  }

  return (
    <div className="min-h-screen bg-page md:py-6">
      <main className="mx-auto min-h-screen w-full max-w-mobile overflow-hidden bg-background shadow-app md:min-h-[calc(100vh-3rem)] md:rounded-[2rem] md:border md:border-border">
        <section className="relative overflow-hidden bg-primary px-6 pb-12 pt-6 text-primary-foreground">
          <div className="login-grid pointer-events-none absolute inset-0 opacity-[0.035]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 -top-16 size-64 rounded-full border-[44px] border-primary-foreground/5" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <Brand inverse />
              <Badge className="bg-primary-foreground/10 text-primary-foreground">UEMA · 2026.2</Badge>
            </div>
            <div className="mt-12 max-w-sm">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-soft">Colaboração que faz sentido</p>
              <h1 className="mt-3 text-[2.35rem] font-black leading-[1.08] tracking-[-0.045em]">
                Sua turma.<br />Seu próximo passo.
              </h1>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-soft">
                Materiais, atividades e conversas acadêmicas organizados no contexto certo.
              </p>
            </div>
          </div>
        </section>

        <div className="relative -mt-5 rounded-t-[1.75rem] bg-background px-5 pb-10 pt-7">
          <section aria-labelledby="demo-title">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 id="demo-title" className="text-lg font-black tracking-tight">Explore o protótipo</h2>
                <p className="mt-1 text-xs text-muted-foreground">Escolha um perfil para começar</p>
              </div>
              <Badge tone="info">Dados fictícios</Badge>
            </div>
            <div className="mt-4 grid gap-2.5">
              {demoAccounts.map((account) => {
                const Icon = account.role === "aluno" ? GraduationCap : account.role === "professor" ? UsersRound : ShieldCheck;
                return (
                  <button
                    key={account.id}
                    disabled={!ready}
                    onClick={() => enter(account)}
                    className="group grid min-h-[4.75rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left shadow-card transition-all hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary"><Icon className="size-5" /></span>
                    <span className="min-w-0">
                      <span className="block text-sm font-extrabold">{account.name}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{account.detail}</span>
                    </span>
                    <ArrowRight className="size-5 text-primary transition-transform group-hover:translate-x-0.5" />
                  </button>
                );
              })}
            </div>
          </section>

          <div className="my-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> ou entre com suas credenciais <span className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={submit} className="grid gap-4" aria-label="Entrar com e-mail e senha">
            <Field label="E-mail institucional" type="email" autoComplete="email" placeholder="voce@uema.br" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <label className="grid gap-2 text-sm font-bold">
              <span>Senha</span>
              <span className="relative block">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="min-h-12 w-full rounded-xl border border-input bg-card px-3.5 pr-12 text-base font-medium outline-none placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/10"
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted-foreground">
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </span>
            </label>
            {error ? <Notice title="Não foi possível entrar" tone="danger">{error}</Notice> : null}
            <Button type="submit" className="mt-1 w-full">Entrar <ArrowRight className="size-4" /></Button>
          </form>

          <details className="mt-5 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
            <summary className="cursor-pointer font-bold text-foreground">Ver credenciais de demonstração</summary>
            <div className="mt-3 grid gap-2">
              {demoAccounts.map((account) => <p key={account.id}><strong className="text-foreground">{account.role}:</strong> {account.email} · {account.password}</p>)}
            </div>
          </details>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-[11px] text-muted-foreground"><UserRound className="size-3.5" /> Protótipo acadêmico · nenhum dado real é coletado</p>
        </div>
      </main>
    </div>
  );
}
