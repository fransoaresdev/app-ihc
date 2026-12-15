import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/turmas/$turmaId/notificacoes")({
  head: () => ({ meta: appMeta("Notificações da turma", "Abra avisos e chegue ao material ou atividade correspondente.") }),
  component: ClassNotificationsPage,
});

function ClassNotificationsPage() {
  const { turmaId } = Route.useParams();
  const { turmas, notifications, markNotificationRead } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  const classNotifications = notifications.filter((item) => item.turmaId === turmaId);
  if (!turma) return <AppShell title="Notificações" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;

  return (
    <AppShell title="Notificações" subtitle="Avisos no contexto desta turma" turma={turma} back>
      <SectionTitle title="Avisos da turma" detail={`${classNotifications.filter((item) => !item.lida).length} não lidos`} />
      {classNotifications.length === 0 ? <EmptyState icon={<Bell className="size-6" />} title="Nenhum aviso" description="Novidades sobre materiais e atividades aparecerão aqui." /> : <div className="grid gap-3">{classNotifications.map((notification) => <Link key={notification.id} to={notification.destino === "atividade" ? "/turmas/$turmaId/atividades/$atividadeId" : "/turmas/$turmaId/materiais/$materialId"} params={notification.destino === "atividade" ? { turmaId, atividadeId: notification.destinoId } : { turmaId, materialId: notification.destinoId }} search={notification.destino === "atividade" ? { from: "notificacoes", data: "" } : { q: "" }} onClick={() => markNotificationRead(notification.id)} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"><Card className={!notification.lida ? "border-primary/30" : ""}><div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3"><div><div className="flex flex-wrap items-center gap-2">{!notification.lida ? <Badge tone="info">Novo</Badge> : <Badge>Lido</Badge>}<span className="text-[11px] text-muted-foreground">{notification.data}</span></div><h2 className="mt-3 text-sm font-extrabold">{notification.titulo}</h2><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{notification.texto}</p></div><ChevronRight className="size-5 text-primary" /></div></Card></Link>)}</div>}
      <Link to="/notificacoes" search={{ turma: "todas" }} className="mt-5 flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-bold text-primary">Filtrar avisos por disciplina</Link>
    </AppShell>
  );
}
