import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, CheckCircle2, Clock3, UserRound, X, XCircle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/admin/solicitacoes/$solicitacaoId")({
  head: () => ({ meta: appMeta("Analisar solicitação", "Confira os dados do pedido e aprove ou recuse o acesso à turma.") }),
  component: RequestDetailPage,
});

function RequestDetailPage() {
  const { solicitacaoId } = Route.useParams();
  const { user, requests, turmas, decideRequest } = useDemo();
  const request = requests.find((item) => item.id === solicitacaoId);
  const turma = turmas.find((item) => item.id === request?.turmaId);

  if (!request || !turma) return <AppShell title="Solicitação não encontrada" back><Notice title="Este pedido não está disponível" tone="danger">Ele pode ter sido restaurado ao reiniciar a demonstração.</Notice></AppShell>;

  return (
    <AppShell title="Analisar solicitação" subtitle="Confira o vínculo antes de decidir" back>
      {user?.role !== "admin" ? <Notice title="Decisão exclusiva da administração" tone="warning" /> : <div className="grid gap-4">
        <Card>
          <div className="flex items-center justify-between gap-3"><Badge tone={request.status === "Aprovada" ? "success" : request.status === "Recusada" ? "danger" : "warning"}>{request.status === "Aprovada" ? <CheckCircle2 className="size-3" /> : request.status === "Recusada" ? <XCircle className="size-3" /> : <Clock3 className="size-3" />}{request.status}</Badge><span className="text-[11px] text-muted-foreground">{request.criadaEm}</span></div>
          <div className="mt-5 flex items-center gap-3 border-b border-border pb-5"><span className="grid size-11 place-items-center rounded-xl bg-accent text-primary"><UserRound className="size-5" /></span><div><p className="text-xs text-muted-foreground">Solicitante</p><h2 className="mt-1 text-base font-extrabold">{request.solicitante}</h2></div></div>
          <dl className="mt-5 grid gap-4 text-sm"><div><dt className="text-xs font-bold text-muted-foreground">Disciplina</dt><dd className="mt-1 font-extrabold">{turma.disciplina}</dd></div><div className="grid grid-cols-2 gap-3"><div><dt className="text-xs font-bold text-muted-foreground">Turma</dt><dd className="mt-1 font-extrabold">{turma.turma}</dd></div><div><dt className="text-xs font-bold text-muted-foreground">Semestre</dt><dd className="mt-1 font-extrabold">{turma.semestre}</dd></div></div><div><dt className="text-xs font-bold text-muted-foreground">Professor responsável</dt><dd className="mt-1 font-semibold">{turma.professor}</dd></div></dl>
        </Card>

        {request.status === "Pendente" ? <>
          <Notice title="Escopo da decisão">Aprovar libera somente {turma.disciplina}, {turma.turma}, {turma.semestre}. Recusar mantém os serviços indisponíveis.</Notice>
          <div className="grid grid-cols-2 gap-3"><Button variant="danger" onClick={() => decideRequest(request.id, "Recusada")}><X className="size-4" /> Recusar</Button><Button onClick={() => decideRequest(request.id, "Aprovada")}><Check className="size-4" /> Aprovar</Button></div>
        </> : <Notice title={request.status === "Aprovada" ? "Acesso aprovado" : "Acesso recusado"} tone={request.status === "Aprovada" ? "success" : "danger"}>{request.status === "Aprovada" ? "A turma já aparece como acessível no percurso da aluna. As demais turmas não foram alteradas." : "A aluna pode acompanhar a recusa, mas os serviços desta turma continuam indisponíveis."}</Notice>}
        <Link to="/admin/solicitacoes" search={{ status: "todas" }} className="flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-bold">Voltar às solicitações</Link>
      </div>}
    </AppShell>
  );
}
