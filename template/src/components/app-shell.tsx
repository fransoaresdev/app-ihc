import { Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bell,
  BookOpenCheck,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  LogIn,
  Repeat2,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { useDemo } from "@/lib/demo-store";
import type { Turma } from "@/lib/demo-data";
import { Badge, Button, Card, EmptyState } from "./app-ui";
import { cn } from "@/lib/utils";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={cn(
          "grid size-9 place-items-center rounded-xl",
          inverse ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground",
        )}
      >
        <BookOpenCheck className="size-5" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className={cn("text-sm font-black tracking-tight", inverse ? "text-primary-foreground" : "text-foreground")}>
        APP<span className={inverse ? "text-primary-soft" : "text-primary"}>-IHC</span>
      </span>
    </span>
  );
}

export function HeaderSearch({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const inputId = `${panelId}-campo`;

  function closeSearch() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <div className="relative">
      <button
        ref={toggleRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "grid size-11 place-items-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground",
          open || value ? "bg-primary-foreground text-primary" : "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20",
        )}
      >
        <Search className="size-5" aria-hidden="true" />
      </button>
      {open ? (
        <div
          id={panelId}
          role="search"
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(21rem,calc(100vw-2.5rem))] animate-enter rounded-2xl border border-border bg-card p-3 text-foreground shadow-card-hover"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
            <label htmlFor={inputId} className="grid gap-2 text-xs font-extrabold">
              <span>{label}</span>
              <span className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  id={inputId}
                  type="search"
                  autoFocus
                  value={value}
                  placeholder={placeholder}
                  onChange={(event) => onChange(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") closeSearch();
                  }}
                  className="min-h-11 w-full min-w-0 rounded-xl border border-input bg-background py-2 pl-9 pr-3 text-sm font-medium text-foreground outline-none transition-colors placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/10"
                />
              </span>
            </label>
            <button
              type="button"
              aria-label="Fechar busca"
              onClick={closeSearch}
              className="grid size-11 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ClassContext({ turma }: { turma: Turma }) {
  const accessible = turma.access === "liberada" || turma.access === "aprovada";
  return (
    <Card className="relative overflow-hidden border-primary/15 bg-class-card p-4">
      <div className="absolute inset-y-0 left-0 w-1 bg-primary" aria-hidden="true" />
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 pl-1">
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-primary">Turma selecionada</p>
          <h2 className="mt-1.5 break-words text-sm font-extrabold leading-snug">{turma.disciplina}</h2>
          <p className="mt-1 text-xs font-medium text-muted-foreground">
            {turma.turma} · {turma.semestre}
          </p>
        </div>
        <Badge tone={turma.status === "Encerrada" ? "neutral" : "success"}>{turma.status}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-primary/10 pt-3 pl-1">
        <span className="text-xs font-semibold text-muted-foreground">
          {accessible ? turma.professor : `Acesso ${turma.access}`}
        </span>
        <Link to="/turmas" className="inline-flex min-h-8 items-center gap-1 text-xs font-extrabold text-primary hover:underline">
          <Repeat2 className="size-3.5" aria-hidden="true" /> Trocar turma
        </Link>
      </div>
    </Card>
  );
}

export function AppShell({
  title,
  subtitle,
  children,
  turma,
  back = false,
  headerAction,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  turma?: Turma | undefined;
  back?: boolean;
  headerAction?: ReactNode;
}) {
  const { user, notifications } = useDemo();
  const router = useRouter();

  if (!user) {
    return (
      <div className="mx-auto grid min-h-screen max-w-mobile place-items-center bg-background p-5">
        <EmptyState
          icon={<LogIn className="size-6" />}
          title="Entre para continuar"
          description="Use uma das três contas de demonstração para acessar este percurso."
          action={<Link to="/" className={cn("inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground")}>Ir para a entrada</Link>}
        />
      </div>
    );
  }

  const unread = notifications.filter((item) => !item.lida).length;
  const home = user.role === "admin" ? "/admin/solicitacoes" : "/turmas";

  return (
    <div className="min-h-screen bg-page md:py-6">
      <div className="relative mx-auto flex min-h-screen w-full max-w-mobile flex-col overflow-hidden bg-background shadow-app md:min-h-[calc(100vh-3rem)] md:rounded-[2rem] md:border md:border-border">
        <header className="relative bg-primary px-5 pb-5 pt-5 text-primary-foreground">
          <div className="flex items-center justify-between gap-3">
            <Link to={home} aria-label="APP-IHC — início"><Brand inverse /></Link>
            <Link to="/conta" className="flex min-h-10 items-center gap-2 rounded-full bg-primary-foreground/10 py-1 pl-3 pr-1 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/20">
              <span className="max-w-24 truncate">{user.role === "aluno" ? "Aluna" : user.role === "professor" ? "Professor" : "Administração"}</span>
              <span className="grid size-8 place-items-center rounded-full bg-primary-foreground text-primary"><UserRound className="size-4" /></span>
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              {back ? (
                <button onClick={() => router.history.back()} className="mb-2 inline-flex min-h-8 items-center gap-1 text-xs font-bold text-primary-soft hover:underline">
                  <ArrowLeft className="size-4" /> Voltar
                </button>
              ) : (
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-soft">Ambiente acadêmico UEMA</p>
              )}
              <h1 className="break-words text-2xl font-black leading-tight tracking-[-0.03em]">{title}</h1>
              {subtitle ? <p className="mt-1.5 text-sm leading-relaxed text-primary-soft">{subtitle}</p> : null}
            </div>
            {headerAction}
          </div>
        </header>

        <main className="flex-1 px-4 pb-28 pt-4">
          {turma ? <div className="mb-5 animate-enter"><ClassContext turma={turma} /></div> : null}
          <div className="animate-enter">{children}</div>
        </main>

        <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-mobile border-t border-border bg-card/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:absolute md:bottom-0 md:rounded-b-[2rem]">
          <div className={cn("grid gap-2", user.role === "admin" ? "grid-cols-2" : "grid-cols-3")}>
            {user.role === "admin" ? (
              <Link to="/admin/solicitacoes" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold text-primary [&.active]:bg-accent">
                <ClipboardCheck className="size-5" /> Solicitações
              </Link>
            ) : (
              <>
                <Link to="/turmas" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold text-muted-foreground [&.active]:bg-accent [&.active]:text-primary">
                  <GraduationCap className="size-5" /> Turmas
                </Link>
                <Link to="/notificacoes" aria-label="Avisos" className="relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold text-muted-foreground [&.active]:bg-accent [&.active]:text-primary">
                  <Bell className="size-5" /> Avisos
                  {unread > 0 ? <span className="absolute right-[calc(50%-1.25rem)] top-1 grid size-4 place-items-center rounded-full bg-destructive text-[9px] text-destructive-foreground">{unread}</span> : null}
                </Link>
              </>
            )}
            <Link to="/conta" className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold text-muted-foreground [&.active]:bg-accent [&.active]:text-primary">
              <UserRound className="size-5" /> Conta
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

export function RoleLabel() {
  const { user } = useDemo();
  return <Badge tone="info">{user?.role === "aluno" ? "Perfil aluno" : user?.role === "professor" ? "Perfil professor" : "Perfil administrador"}</Badge>;
}

export function LogoutButton() {
  const { logout } = useDemo();
  const router = useRouter();
  return <Button variant="secondary" onClick={() => { logout(); router.navigate({ to: "/" }); }}>Sair da conta</Button>;
}
