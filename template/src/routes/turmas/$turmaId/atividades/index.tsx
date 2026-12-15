import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, ClipboardList, UsersRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/turmas/$turmaId/atividades/")({
  head: () => ({ meta: appMeta("Atividades", "Consulte prazos, instruções, entregas e atividades substitutas.") }),
  component: ActivitiesPage,
});

function ActivitiesPage() {
  const { turmaId } = Route.useParams();
  const { user, turmas, activities, deliveries } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  const classActivities = activities.filter((item) => item.turmaId === turmaId);
  if (!turma) return <AppShell title="Atividades" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;

  return (
    <AppShell title="Atividades" subtitle={user?.role === "professor" ? "Acompanhe prazos e entregas" : "Organize seus próximos trabalhos"} turma={turma} back>
      <SectionTitle title="Atividades da turma" detail={`${classActivities.length} ${classActivities.length === 1 ? "publicação" : "publicações"}`} />
      {classActivities.length === 0 ? <EmptyState icon={<ClipboardList className="size-6" />} title="Nenhuma atividade publicada" description="Quando o professor publicar uma atividade, ela aparecerá aqui com prazo e instruções." /> : (
        <div className="grid gap-3">
          {classActivities.map((activity) => {
            const ownDelivery = deliveries.find((item) => item.atividadeId === activity.id && item.aluno === "Mariana Costa");
            const classDeliveries = deliveries.filter((item) => item.atividadeId === activity.id);
            return (
              <Link key={activity.id} to="/turmas/$turmaId/atividades/$atividadeId" params={{ turmaId, atividadeId: activity.id }} search={{ from: "", data: "" }} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <Card className="transition-all group-hover:border-primary/40 group-hover:shadow-card-hover">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={activity.status === "Aberta" ? "success" : activity.status === "Cancelada" ? "danger" : "neutral"}>{activity.status}</Badge>
                    <Badge tone="info">{activity.tipo === "Em grupo" ? <UsersRound className="size-3" /> : null}{activity.tipo}</Badge>
                    {activity.substitutaDe ? <Badge tone="warning">Substituta</Badge> : null}
                  </div>
                  <h2 className="mt-3 text-base font-extrabold">{activity.titulo}</h2>
                  <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><CalendarClock className="mt-0.5 size-4 shrink-0 text-primary" /> Prazo: {activity.prazo}</p>
                  <div className="mt-4 border-t border-border pt-3 text-xs font-bold">
                    {user?.role === "professor" ? <span className="text-primary">{classDeliveries.length} {classDeliveries.length === 1 ? "entrega recebida" : "entregas recebidas"}</span> : ownDelivery ? <span className="text-success">Entrega recebida · versão {ownDelivery.versao}</span> : activity.status === "Aberta" ? <span className="text-warning">Pendente de envio</span> : <span className="text-muted-foreground">Sem envio</span>}
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
