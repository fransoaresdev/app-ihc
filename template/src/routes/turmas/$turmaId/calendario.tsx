import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { CalendarDays, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ data: z.string().default("2026-12-18").catch("2026-12-18") });
const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];

export const Route = createFileRoute("/turmas/$turmaId/calendario")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Calendário", "Selecione uma data com prazo e abra a atividade correspondente.") }),
  component: CalendarPage,
});

function CalendarPage() {
  const { turmaId } = Route.useParams();
  const { data } = Route.useSearch();
  const navigate = useNavigate({ from: "/turmas/$turmaId/calendario" });
  const { turmas, activities } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  const classActivities = activities.filter((item) => item.turmaId === turmaId);
  const selectedActivities = classActivities.filter((item) => item.dataPrazo === data);
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  const firstWeekDay = new Date(Date.UTC(2026, 11, 1)).getUTCDay();
  const selectedDay = Number(data.split("-")[2] ?? 18);

  if (!turma) return <AppShell title="Calendário" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;

  return (
    <AppShell title="Calendário" subtitle="Dezembro de 2026" turma={turma} back>
      <Card>
        <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-bold text-muted-foreground">Calendário acadêmico</p><h2 className="mt-1 text-lg font-black">Dezembro <span className="font-medium text-muted-foreground">2026</span></h2></div><span className="grid size-10 place-items-center rounded-xl bg-accent text-primary"><CalendarDays className="size-5" /></span></div>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-extrabold text-muted-foreground">{weekDays.map((day, index) => <span key={`${day}-${index}`} className="py-2">{day}</span>)}</div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstWeekDay }, (_, index) => <span key={`blank-${index}`} />)}
          {days.map((day) => {
            const iso = `2026-12-${String(day).padStart(2, "0")}`;
            const hasActivity = classActivities.some((item) => item.dataPrazo === iso);
            const selected = day === selectedDay;
            return <button key={day} type="button" aria-label={`${day} de dezembro de 2026${hasActivity ? ", com prazo" : ""}`} aria-pressed={selected} onClick={() => navigate({ search: { data: iso } })} className={`relative aspect-square min-h-9 rounded-xl text-xs font-bold transition-colors ${selected ? "bg-primary text-primary-foreground" : hasActivity ? "bg-accent text-primary" : "text-foreground hover:bg-muted"}`}>{day}{hasActivity ? <span className={`absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${selected ? "bg-primary-foreground" : "bg-primary"}`} /> : null}</button>;
          })}
        </div>
        <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground"><span className="size-2 rounded-full bg-primary" /> Data com prazo de atividade</div>
      </Card>

      <div className="mt-6">
        <SectionTitle title={`Prazos de ${selectedDay} de dezembro`} detail={selectedActivities.length ? `${selectedActivities.length} ${selectedActivities.length === 1 ? "atividade neste dia" : "atividades neste dia"}` : "Nenhum prazo nesta data"} />
        {selectedActivities.length === 0 ? <EmptyState icon={<CalendarDays className="size-6" />} title="Dia sem atividades" description="Selecione uma data destacada no calendário para consultar um prazo." /> : <div className="grid gap-3">{selectedActivities.map((activity) => <Link key={activity.id} to="/turmas/$turmaId/atividades/$atividadeId" params={{ turmaId, atividadeId: activity.id }} search={{ from: "calendario", data }} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"><Card><div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><div><Badge tone={activity.status === "Aberta" ? "success" : activity.status === "Cancelada" ? "danger" : "neutral"}>{activity.status}</Badge><h2 className="mt-3 text-sm font-extrabold">{activity.titulo}</h2><p className="mt-1 text-xs text-muted-foreground">{activity.prazo}</p></div><ChevronRight className="size-5 text-primary" /></div></Card></Link>)}</div>}
      </div>
      {selectedActivities.length > 0 ? <div className="mt-4"><Notice title="Retorno preservado">Ao abrir a atividade, você poderá voltar diretamente para {selectedDay} de dezembro.</Notice></div> : null}
    </AppShell>
  );
}
