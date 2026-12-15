import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, Plus, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, Field, Notice, TextArea } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ origem: z.string().default("").catch("") });

export const Route = createFileRoute("/turmas/$turmaId/publicar-atividade")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Publicar atividade", "Crie uma atividade individual ou em grupo com prazo e instruções.") }),
  component: PublishActivityPage,
});

function PublishActivityPage() {
  const { turmaId } = Route.useParams();
  const { origem } = Route.useSearch();
  const { user, turmas, activities, publishActivity } = useDemo();
  const original = activities.find((item) => item.id === origem);
  const [title, setTitle] = useState(original ? `${original.titulo} — substituta` : "");
  const [instructions, setInstructions] = useState(original ? `Nova oportunidade de entrega para ${original.titulo}. O envio é facultativo para quem já entregou a atividade original.` : "");
  const [date, setDate] = useState("2026-12-22");
  const [time, setTime] = useState("23:59");
  const [type, setType] = useState<"Individual" | "Em grupo">(original?.tipo ?? "Individual");
  const [publishedId, setPublishedId] = useState("");
  const turma = turmas.find((item) => item.id === turmaId);

  if (!turma) return <AppShell title="Publicar atividade" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;
  if (user?.role !== "professor") return <AppShell title="Publicar atividade" turma={turma} back><Notice title="Ação exclusiva do professor" tone="warning">Entre com a conta docente para publicar uma atividade.</Notice></AppShell>;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = publishActivity({ turmaId, titulo: title.trim(), instrucoes: instructions.trim(), dataPrazo: date, horario: time, tipo: type, ...(original ? { substitutaDe: original.id } : {}) });
    setPublishedId(id);
  }

  return (
    <AppShell title={original ? "Atividade substituta" : "Publicar atividade"} subtitle={original ? "Defina uma nova identificação e um novo prazo" : "Crie um novo trabalho para a turma"} turma={turma} back>
      {publishedId ? (
        <div className="grid gap-4">
          <div className="grid justify-items-center py-5 text-center"><span className="grid size-16 place-items-center rounded-full bg-success-soft text-success"><CheckCircle2 className="size-8" /></span><h2 className="mt-4 text-xl font-black">Atividade publicada</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">A publicação já aparece na turma e nas notificações da aluna.</p></div>
          <Card><Badge tone="success">Aberta</Badge><h2 className="mt-3 text-lg font-black">{title}</h2><p className="mt-2 text-xs text-muted-foreground">{date.split("-").reverse().join("/")} às {time.replace(":", "h")} · {type}</p>{original ? <p className="mt-3 text-xs font-bold text-warning">Substitui: {original.titulo} (Cancelada)</p> : null}</Card>
          <Link to="/turmas/$turmaId/atividades/$atividadeId" params={{ turmaId, atividadeId: publishedId }} search={{ from: "", data: "" }} className="flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground">Abrir atividade publicada</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-5">
          {original ? <Notice title="Atividade original preservada" tone="warning">“{original.titulo}” permanece identificada como <strong>Cancelada</strong>. Esta nova atividade terá entrega e prazo próprios.</Notice> : null}
          <Field label="Título" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Ex.: Análise de usabilidade" required />
          <TextArea label="Instruções" value={instructions} onChange={(event) => setInstructions(event.target.value)} placeholder="Explique o que deve ser produzido e entregue" required />
          <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3"><Field label="Data do prazo" type="date" value={date} onChange={(event) => setDate(event.target.value)} required /><Field label="Horário" type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></div>
          <fieldset><legend className="text-sm font-bold">Formato da atividade</legend><div className="mt-2 grid grid-cols-2 gap-2">{(["Individual", "Em grupo"] as const).map((option) => <button key={option} type="button" onClick={() => setType(option)} aria-pressed={type === option} className={`min-h-12 rounded-xl border px-3 text-sm font-bold ${type === option ? "border-primary bg-accent text-primary" : "border-border bg-card text-muted-foreground"}`}>{option}</button>)}</div></fieldset>
          <Button type="submit" disabled={!title.trim() || !instructions.trim() || !date || !time}>{original ? <RefreshCw className="size-4" /> : <Plus className="size-4" />} Confirmar publicação</Button>
        </form>
      )}
    </AppShell>
  );
}
