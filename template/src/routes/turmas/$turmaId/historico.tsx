import { createFileRoute, Link } from "@tanstack/react-router";
import { FileCheck2, History } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/turmas/$turmaId/historico")({
  head: () => ({ meta: appMeta("Histórico de trabalhos", "Consulte atividades, situação, arquivos válidos e horários das entregas.") }),
  component: HistoryPage,
});

function HistoryPage() {
  const { turmaId } = Route.useParams();
  const { turmas, activities, deliveries } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  const classActivities = activities.filter((item) => item.turmaId === turmaId);
  const entries = deliveries.filter((item) => item.aluno === "Mariana Costa" && classActivities.some((activity) => activity.id === item.atividadeId));

  if (!turma) return <AppShell title="Histórico" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;

  return (
    <AppShell title="Histórico de trabalhos" subtitle="Suas entregas válidas nesta turma" turma={turma} back>
      <SectionTitle title="Entregas registradas" detail={`${entries.length} ${entries.length === 1 ? "trabalho localizado" : "trabalhos localizados"}`} />
      {entries.length === 0 ? <EmptyState icon={<History className="size-6" />} title="Nenhuma entrega nesta turma" description="Depois que você confirmar um envio, o arquivo e o horário aparecerão neste histórico." action={<Link to="/turmas/$turmaId/atividades" params={{ turmaId }} className="text-sm font-bold text-primary">Ver atividades</Link>} /> : <div className="grid gap-3">{entries.map((delivery) => { const activity = activities.find((item) => item.id === delivery.atividadeId); return <Link key={delivery.id} to="/turmas/$turmaId/atividades/$atividadeId" params={{ turmaId, atividadeId: delivery.atividadeId }} search={{ from: "historico", data: "" }} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"><Card><div className="flex flex-wrap items-center gap-2"><Badge tone="success">Entrega recebida</Badge><Badge tone={activity?.status === "Cancelada" ? "danger" : "neutral"}>{activity?.status}</Badge></div><h2 className="mt-3 text-sm font-extrabold">{activity?.titulo}</h2><p className="mt-1 text-xs text-muted-foreground">{turma.disciplina} · {turma.turma} · {turma.semestre}</p><div className="mt-4 flex items-start gap-3 rounded-xl bg-muted p-3"><FileCheck2 className="mt-0.5 size-5 shrink-0 text-primary" /><div className="min-w-0"><p className="break-words text-xs font-bold">{delivery.arquivo} · V{delivery.versao}</p><p className="mt-1 text-[11px] text-muted-foreground">Entrega válida em {delivery.recebidoEm}</p></div></div></Card></Link>; })}</div>}
    </AppShell>
  );
}
