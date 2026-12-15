import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle2, ChevronRight, ClipboardCheck, Clock3, XCircle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ status: z.string().default("todas").catch("todas") });

export const Route = createFileRoute("/admin/solicitacoes/")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Gestão de acessos", "Analise solicitações de ingresso e registre aprovação ou recusa por turma.") }),
  component: AdminRequestsPage,
});

function AdminRequestsPage() {
  const { status } = Route.useSearch();
  const navigate = useNavigate({ from: "/admin/solicitacoes/" });
  const { user, requests, turmas } = useDemo();
  const selected = ["todas", "Pendente", "Aprovada", "Recusada"].includes(status) ? status : "todas";
  const filtered = requests.filter((item) => selected === "todas" || item.status === selected);

  return (
    <AppShell title="Solicitações de acesso" subtitle="Gestão acadêmica de vínculos com turmas">
      {user?.role !== "admin" ? <Notice title="Área administrativa" tone="warning">Entre com a conta de demonstração da administração para analisar pedidos.</Notice> : <>
        <label className="grid gap-2 text-sm font-bold">Filtrar por estado<select value={selected} onChange={(event) => navigate({ search: { status: event.target.value } })} className="min-h-12 rounded-xl border border-input bg-card px-3 text-sm font-medium"><option value="todas">Todas as solicitações</option><option value="Pendente">Pendentes</option><option value="Aprovada">Aprovadas</option><option value="Recusada">Recusadas</option></select></label>
        <div className="mt-6"><SectionTitle title="Pedidos dos estudantes" detail={`${filtered.length} ${filtered.length === 1 ? "solicitação" : "solicitações"}`} />
          {filtered.length === 0 ? <EmptyState icon={<ClipboardCheck className="size-6" />} title={requests.length === 0 ? "Nenhuma solicitação recebida" : "Nenhum pedido neste estado"} description={requests.length === 0 ? "Entre como Mariana Costa e solicite acesso a Sistemas Colaborativos ou Computação Ubíqua. O pedido aparecerá aqui." : "Escolha outro estado no filtro para consultar as decisões."} /> : <div className="grid gap-3">{filtered.map((request) => { const turma = turmas.find((item) => item.id === request.turmaId); if (!turma) return null; const Icon = request.status === "Aprovada" ? CheckCircle2 : request.status === "Recusada" ? XCircle : Clock3; return <Link key={request.id} to="/admin/solicitacoes/$solicitacaoId" params={{ solicitacaoId: request.id }} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"><Card className="transition-all group-hover:border-primary/40"><div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><div className="min-w-0"><Badge tone={request.status === "Aprovada" ? "success" : request.status === "Recusada" ? "danger" : "warning"}><Icon className="size-3" /> {request.status}</Badge><h2 className="mt-3 text-sm font-extrabold">{request.solicitante}</h2><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{turma.disciplina}<br />{turma.turma} · {turma.semestre}</p></div><ChevronRight className="size-5 text-primary" /></div></Card></Link>; })}</div>}
        </div>
        {requests.length > 0 ? <div className="mt-5"><Notice title="Decisão por turma">A aprovação libera somente a oferta solicitada. Para demonstrar aprovação e recusa, envie dois pedidos com a conta da aluna.</Notice></div> : null}
      </>}
    </AppShell>
  );
}
