import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Clock3, LockKeyhole, Search, Send, XCircle } from "lucide-react";
import { AppShell, HeaderSearch } from "@/components/app-shell";
import { Badge, Button, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({
  q: z.string().default("").catch(""),
  aba: z.string().default("atuais").catch("atuais"),
});

export const Route = createFileRoute("/turmas/")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Minhas turmas", "Consulte turmas atuais e anteriores e solicite acesso a novas ofertas.") }),
  component: ClassesPage,
});

function ClassesPage() {
  const { user, turmas, setSelectedTurmaId, requestAccess } = useDemo();
  const { q, aba } = Route.useSearch();
  const navigate = useNavigate({ from: "/turmas/" });
  const [requested, setRequested] = useState("");
  const isProfessor = user?.role === "professor";
  const ownClasses = isProfessor ? turmas.filter((item) => item.professor === user?.name) : turmas;
  const currentTab = aba === "anteriores" ? "anteriores" : "atuais";
  const normalized = q.trim().toLocaleLowerCase("pt-BR");
  const accessible = ownClasses.filter((item) => item.access === "liberada" || item.access === "aprovada");
  const filtered = accessible.filter((item) => {
    const matchesTab = currentTab === "anteriores" ? item.status === "Encerrada" : item.status === "Em andamento";
    const matchesQuery = !normalized || `${item.disciplina} ${item.semestre} ${item.turma}`.toLocaleLowerCase("pt-BR").includes(normalized);
    return matchesTab && matchesQuery;
  });
  const discoverable = isProfessor ? [] : ownClasses.filter((item) => item.access !== "liberada" && item.access !== "aprovada");

  function request(id: string, name: string) {
    requestAccess(id);
    setRequested(name);
  }

  return (
    <AppShell
      title={isProfessor ? "Minhas turmas" : "Olá, Mariana"}
      subtitle={isProfessor ? "Selecione uma turma para gerenciar" : "O que vamos estudar hoje?"}
      headerAction={<HeaderSearch label="Buscar turma" placeholder="Disciplina ou semestre" value={q} onChange={(value) => navigate({ search: (prev) => ({ ...prev, q: value }) })} />}
    >
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1.5" role="tablist" aria-label="Período das turmas">
        {(["atuais", "anteriores"] as const).map((tab) => (
          <Link
            key={tab}
            to="/turmas"
            search={{ q, aba: tab }}
            role="tab"
            aria-selected={currentTab === tab}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${currentTab === tab ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`}
          >
            {tab === "atuais" ? <BookOpen className="size-4" /> : <CalendarDays className="size-4" />}
            Turmas {tab}
          </Link>
        ))}
      </div>

      <div className="mt-5">
        <SectionTitle title={currentTab === "atuais" ? "Em andamento" : "Histórico de turmas"} detail={`${filtered.length} ${filtered.length === 1 ? "turma encontrada" : "turmas encontradas"}`} />
        {filtered.length === 0 ? (
          <EmptyState icon={<Search className="size-6" />} title="Nenhuma turma encontrada" description="Tente buscar por Interação Humano-Computador ou por um semestre como 2026.1." action={<Link to="/turmas" search={{ q: "", aba: currentTab }} className="text-sm font-bold text-primary hover:underline">Limpar busca</Link>} />
        ) : (
          <div className="grid gap-3">
            {filtered.map((turma) => (
              <Link key={turma.id} to="/turmas/$turmaId" params={{ turmaId: turma.id }} onClick={() => setSelectedTurmaId(turma.id)} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <Card className="relative overflow-hidden py-5 transition-all group-hover:border-primary/40 group-hover:shadow-card-hover">
                  <div className="absolute right-0 top-0 size-24 rounded-bl-[4rem] bg-accent/60" aria-hidden="true" />
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={turma.status === "Encerrada" ? "neutral" : "success"}>{turma.status}</Badge>
                      <span className="text-xs font-bold text-muted-foreground">{turma.semestre}</span>
                    </div>
                    <h2 className="mt-4 max-w-xs break-words text-base font-extrabold leading-snug">{turma.disciplina}</h2>
                    <p className="mt-1.5 text-sm text-muted-foreground">{turma.turma} · {turma.professor}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-primary">Abrir serviços <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      {!isProfessor && discoverable.length > 0 ? (
        <div className="mt-8">
          <SectionTitle title="Descobrir turmas" detail="Solicite ingresso para acessar os serviços" action={<Link to="/solicitacoes" className="text-xs font-bold text-primary hover:underline">Acompanhar</Link>} />
          {requested ? <div className="mb-3"><Notice title="Solicitação enviada" tone="success">Seu pedido para {requested} está <strong>Pendente</strong> de análise.</Notice></div> : null}
          <div className="grid gap-3">
            {discoverable.map((turma) => (
              <Card key={turma.id}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-muted text-muted-foreground"><LockKeyhole className="size-5" /></span>
                  <div className="min-w-0">
                    <h2 className="text-sm font-extrabold">{turma.disciplina}</h2>
                    <p className="mt-1 text-xs text-muted-foreground">{turma.turma} · {turma.semestre}</p>
                  </div>
                </div>
                {turma.access === "bloqueada" ? (
                  <Button variant="secondary" className="mt-4 w-full" onClick={() => request(turma.id, turma.disciplina)}><Send className="size-4" /> Solicitar acesso</Button>
                ) : (
                  <div className="mt-4">
                    <Notice title={turma.access === "pendente" ? "Solicitação pendente" : "Solicitação recusada"} tone={turma.access === "pendente" ? "warning" : "danger"}>
                      {turma.access === "pendente" ? "A administração ainda não decidiu. Os serviços continuam indisponíveis." : "Os serviços desta turma continuam indisponíveis."}
                    </Notice>
                    <Link to="/solicitacoes" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">Ver detalhes <ArrowRight className="size-3.5" /></Link>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      {!isProfessor ? (
        <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-muted-foreground">
          <span className="flex items-center justify-center gap-1"><Clock3 className="size-3.5 text-warning" /> Pendente</span>
          <span className="flex items-center justify-center gap-1"><CheckCircle2 className="size-3.5 text-success" /> Aprovada</span>
          <span className="flex items-center justify-center gap-1"><XCircle className="size-3.5 text-destructive" /> Recusada</span>
        </div>
      ) : null}
    </AppShell>
  );
}
