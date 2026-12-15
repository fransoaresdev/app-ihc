import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Bell, ChevronRight, Filter } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ turma: z.string().default("todas").catch("todas") });

export const Route = createFileRoute("/notificacoes")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Avisos", "Filtre notificações por disciplina e abra o conteúdo correspondente.") }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const { turma } = Route.useSearch();
  const navigate = useNavigate({ from: "/notificacoes" });
  const { turmas, notifications, markNotificationRead } = useDemo();
  const available = turmas.filter((item) => notifications.some((notification) => notification.turmaId === item.id));
  const selected = turma === "todas" ? "todas" : available.some((item) => item.id === turma) ? turma : "todas";
  const filtered = notifications.filter((item) => selected === "todas" || item.turmaId === selected);

  return (
    <AppShell title="Avisos" subtitle="Novidades das suas turmas">
      <label className="grid gap-2 text-sm font-bold"><span className="flex items-center gap-2"><Filter className="size-4 text-primary" /> Filtrar por disciplina</span><select value={selected} onChange={(event) => navigate({ search: { turma: event.target.value } })} className="min-h-12 w-full rounded-xl border border-input bg-card px-3 text-sm font-medium"><option value="todas">Todas as disciplinas</option>{available.map((item) => <option key={item.id} value={item.id}>{item.disciplina} · {item.semestre}</option>)}</select></label>
      <div className="mt-6"><SectionTitle title={selected === "todas" ? "Todos os avisos" : "Avisos filtrados"} detail={`${filtered.length} ${filtered.length === 1 ? "notificação" : "notificações"}`} />
        {filtered.length === 0 ? <EmptyState icon={<Bell className="size-6" />} title="Nenhum aviso encontrado" description="Selecione outra disciplina para consultar as notificações." /> : <div className="grid gap-3">{filtered.map((notification) => { const classInfo = turmas.find((item) => item.id === notification.turmaId); if (!classInfo) return null; return <Link key={notification.id} to={notification.destino === "atividade" ? "/turmas/$turmaId/atividades/$atividadeId" : "/turmas/$turmaId/materiais/$materialId"} params={notification.destino === "atividade" ? { turmaId: classInfo.id, atividadeId: notification.destinoId } : { turmaId: classInfo.id, materialId: notification.destinoId }} search={notification.destino === "atividade" ? { from: "notificacoes", data: "" } : { q: "" }} onClick={() => markNotificationRead(notification.id)} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"><Card className={!notification.lida ? "border-primary/30" : ""}><div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3"><div><div className="flex flex-wrap items-center gap-2">{!notification.lida ? <Badge tone="info">Novo</Badge> : <Badge>Lido</Badge>}<span className="text-[11px] text-muted-foreground">{notification.data}</span></div><h2 className="mt-3 text-sm font-extrabold">{notification.titulo}</h2><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{notification.texto}</p><p className="mt-3 border-t border-border pt-3 text-[11px] font-bold text-primary">{classInfo.disciplina} · {classInfo.turma} · {classInfo.semestre}</p></div><ChevronRight className="size-5 text-primary" /></div></Card></Link>; })}</div>}
      </div>
      <div className="mt-5"><Notice title="Do aviso ao conteúdo">Cada notificação abre o material ou a atividade correspondente, preservando a identificação da turma.</Notice></div>
    </AppShell>
  );
}
