import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ClipboardList, Clock3, XCircle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/solicitacoes")({
  head: () => ({ meta: appMeta("Solicitações de acesso", "Acompanhe pedidos pendentes, aprovados e recusados.") }),
  component: StudentRequestsPage,
});

function StudentRequestsPage() {
  const { requests, turmas } = useDemo();
  const ownRequests = requests.filter((item) => item.solicitante === "Mariana Costa");
  return (
    <AppShell title="Solicitações de acesso" subtitle="Acompanhe cada decisão por turma" back>
      <SectionTitle title="Meus pedidos" detail="A aprovação libera somente a turma solicitada" />
      {ownRequests.length === 0 ? (
        <EmptyState icon={<ClipboardList className="size-6" />} title="Nenhuma solicitação ainda" description="Em Minhas turmas, procure a seção Descobrir turmas para pedir ingresso." action={<Link to="/turmas" className="text-sm font-bold text-primary hover:underline">Buscar turmas</Link>} />
      ) : (
        <div className="grid gap-3">
          {ownRequests.map((request) => {
            const turma = turmas.find((item) => item.id === request.turmaId);
            if (!turma) return null;
            const Icon = request.status === "Aprovada" ? CheckCircle2 : request.status === "Recusada" ? XCircle : Clock3;
            return (
              <Card key={request.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><h2 className="text-sm font-extrabold">{turma.disciplina}</h2><p className="mt-1 text-xs text-muted-foreground">{turma.turma} · {turma.semestre}</p></div>
                  <Badge tone={request.status === "Aprovada" ? "success" : request.status === "Recusada" ? "danger" : "warning"}><Icon className="size-3" /> {request.status}</Badge>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">Solicitado em {request.criadaEm}</p>
                <div className="mt-4">
                  {request.status === "Aprovada" ? (
                    <><Notice title="Acesso liberado" tone="success">Somente os serviços desta turma foram liberados.</Notice><Link to="/turmas/$turmaId" params={{ turmaId: turma.id }} className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground">Abrir serviços da turma</Link></>
                  ) : request.status === "Recusada" ? (
                    <Notice title="Acesso não liberado" tone="danger">A turma permanece indisponível. Em caso de dúvida, procure a coordenação acadêmica.</Notice>
                  ) : (
                    <Notice title="Aguardando análise" tone="warning">A administração acadêmica ainda não registrou uma decisão.</Notice>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
