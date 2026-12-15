import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AlertTriangle, CalendarClock, CheckCircle2, FileCheck2, FileUp, MessageCircleQuestion, RefreshCw, Send, UsersRound, XCircle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, FileRow, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";
import { canSubmitActivity } from "@/lib/demo-rules";

const searchSchema = z.object({
  from: z.string().default("").catch(""),
  data: z.string().default("").catch(""),
});

export const Route = createFileRoute("/turmas/$turmaId/atividades/$atividadeId/")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Detalhe da atividade", "Consulte instruções, prazo, envio e a versão válida da entrega.") }),
  component: ActivityDetailPage,
});

function ActivityDetailPage() {
  const { turmaId, atividadeId } = Route.useParams();
  const { from, data } = Route.useSearch();
  const { user, turmas, activities, deliveries, submitDelivery, cancelActivity } = useDemo();
  const [selectedName, setSelectedName] = useState("");
  const [shouldFail, setShouldFail] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const turma = turmas.find((item) => item.id === turmaId);
  const activity = activities.find((item) => item.id === atividadeId && item.turmaId === turmaId);
  const delivery = deliveries.find((item) => item.atividadeId === atividadeId && item.aluno === "Mariana Costa");

  if (!turma || !activity) return <AppShell title="Atividade indisponível" turma={turma} back><Notice title="Não foi possível localizar esta atividade" tone="danger">Volte à lista da turma e tente novamente.</Notice></AppShell>;

  const readOnly = !canSubmitActivity(turma.status, activity.status);
  const isProfessor = user?.role === "professor";
  const classDeliveries = deliveries.filter((item) => item.atividadeId === activity.id);
  const original = activity.substitutaDe ? activities.find((item) => item.id === activity.substitutaDe) : undefined;

  function confirmSubmission() {
    if (!selectedName) return;
    const success = submitDelivery(activity!.id, selectedName, shouldFail);
    setFailed(!success);
    setConfirmed(success);
    if (success) setSelectedName("");
  }

  return (
    <AppShell title={activity.titulo} subtitle={`${activity.tipo} · ${activity.status}`} turma={turma} back>
      <div className="grid gap-4">
        <div className="flex flex-wrap gap-2">
          <Badge tone={activity.status === "Aberta" ? "success" : activity.status === "Cancelada" ? "danger" : "neutral"}>{activity.status}</Badge>
          <Badge tone="info">{activity.tipo === "Em grupo" ? <UsersRound className="size-3" /> : null}{activity.tipo}</Badge>
          {activity.substitutaDe ? <Badge tone="warning">Atividade substituta</Badge> : null}
        </div>

        <Card>
          <SectionTitle title="Instruções" />
          <p className="text-sm leading-7 text-muted-foreground">{activity.instrucoes}</p>
          <div className="mt-5 flex items-start gap-3 rounded-xl bg-muted p-3"><CalendarClock className="mt-0.5 size-5 shrink-0 text-primary" /><div><p className="text-xs font-bold text-muted-foreground">Prazo de entrega</p><p className="mt-1 text-sm font-extrabold">{activity.prazo}</p></div></div>
        </Card>

        {original ? <Notice title="Envio facultativo na substituta" tone="info">Esta atividade substitui “{original.titulo}”. Quem já entregou a original pode enviar aqui durante o novo prazo, sem obrigatoriedade.</Notice> : null}

        {isProfessor ? (
          <>
            <Link to="/turmas/$turmaId/atividades/$atividadeId/entregas" params={{ turmaId, atividadeId }} search={{ aluno: "" }} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-button"><FileCheck2 className="size-5" /> Ver entregas da atividade ({classDeliveries.length})</Link>
            {activity.status === "Aberta" && turma.status === "Em andamento" ? (
              <Card>
                <h2 className="text-sm font-extrabold">Precisa abrir outro prazo?</h2><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Cancele a original e publique uma substituta com identificação e prazo próprios.</p>
                {!confirmCancel ? <Button variant="secondary" className="mt-4 w-full" onClick={() => setConfirmCancel(true)}><XCircle className="size-4" /> Cancelar atividade</Button> : <div className="mt-4"><Notice title="Confirmar cancelamento" tone="warning">A atividade original ficará identificada como Cancelada e bloqueará novos envios.</Notice><div className="mt-3 grid grid-cols-2 gap-2"><Button variant="secondary" onClick={() => setConfirmCancel(false)}>Voltar</Button><Button variant="danger" onClick={() => { cancelActivity(activity.id); setConfirmCancel(false); }}>Confirmar</Button></div></div>}
              </Card>
            ) : null}
            {activity.status === "Cancelada" ? <Link to="/turmas/$turmaId/publicar-atividade" params={{ turmaId }} search={{ origem: activity.id }} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary bg-accent px-4 text-sm font-bold text-primary"><RefreshCw className="size-4" /> Publicar atividade substituta</Link> : null}
          </>
        ) : (
          <>
            {delivery && !confirmed ? (
              <Card className="border-success/25">
                <div className="flex items-center justify-between gap-3"><h2 className="text-sm font-extrabold text-success">Versão válida</h2><Badge tone="success">Versão {delivery.versao}</Badge></div>
                <div className="mt-3"><FileRow name={delivery.arquivo} detail={`Recebido em ${delivery.recebidoEm}`} /></div>
              </Card>
            ) : null}

            {confirmed && delivery ? (
              <Card className="border-success/30 bg-success-soft/50">
                <div className="flex items-center gap-3"><CheckCircle2 className="size-7 shrink-0 text-success" /><div><h2 className="text-lg font-black text-success">Entrega recebida</h2><p className="text-xs text-success">A nova versão já está visível para o professor.</p></div></div>
                <div className="mt-4"><FileRow name={delivery.arquivo} detail={`${turma.disciplina} · ${turma.turma}`} /></div>
                <p className="mt-3 text-xs font-bold text-success">Recebido em {delivery.recebidoEm} · Versão {delivery.versao}</p>
              </Card>
            ) : null}

            {failed ? <Notice title="Falha simulada no reenvio" tone="danger">O novo arquivo não foi registrado. {delivery ? `A versão ${delivery.versao}, ${delivery.arquivo}, continua válida.` : "Nenhuma versão foi criada."}</Notice> : null}

            {readOnly ? (
              <Notice title={activity.status === "Cancelada" ? "Envios bloqueados: atividade cancelada" : "Envios bloqueados: prazo encerrado"} tone="warning">{activity.status === "Cancelada" ? "Se o professor publicar uma substituta, ela terá prazo e identificação próprios." : "Esta atividade está disponível somente para consulta."}</Notice>
            ) : (
              <Card>
                <SectionTitle title={delivery ? "Reenviar trabalho" : "Enviar trabalho"} detail={delivery ? "A nova versão só substitui a atual após a confirmação" : "Selecione um PDF e revise antes de confirmar"} />
                <label className="grid cursor-pointer justify-items-center rounded-2xl border border-dashed border-primary/40 bg-accent/40 px-5 py-7 text-center focus-within:outline-2 focus-within:outline-ring">
                  <FileUp className="size-8 text-primary" /><span className="mt-3 text-sm font-extrabold">Selecionar arquivo PDF</span><span className="mt-1 text-xs text-muted-foreground">O anexo ainda não será enviado</span>
                  <input aria-label="Selecionar arquivo PDF" type="file" accept=".pdf,application/pdf" className="sr-only" onChange={(event) => { setSelectedName(event.target.files?.[0]?.name ?? ""); setConfirmed(false); setFailed(false); }} />
                </label>
                {selectedName ? <div className="mt-4 grid gap-3"><FileRow name={selectedName} detail="Revisão do anexo" /><Notice title="Arquivo anexado" tone="warning"><strong>Pendente: falta confirmar o envio.</strong> Até lá, a versão válida não muda.</Notice></div> : null}
                {delivery ? <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl bg-muted p-3 text-xs font-semibold"><input type="checkbox" checked={shouldFail} onChange={(event) => setShouldFail(event.target.checked)} className="mt-0.5 size-4 accent-primary" /><span>Simular falha no reenvio e preservar a versão anterior</span></label> : null}
                <Button className="mt-4 w-full" disabled={!selectedName} onClick={confirmSubmission}><Send className="size-4" /> Confirmar {delivery ? "reenvio" : "envio"}</Button>
              </Card>
            )}

            <Link to="/turmas/$turmaId/interacoes" params={{ turmaId }} search={{ aba: "duvidas", atividade: activity.id }} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold text-primary"><MessageCircleQuestion className="size-4" /> Ver dúvidas desta atividade</Link>
          </>
        )}
      </div>
      {from === "calendario" ? <Link to="/turmas/$turmaId/calendario" params={{ turmaId }} search={{ data }} className="mt-5 flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-bold">Voltar ao dia selecionado</Link> : null}
      {activity.status === "Cancelada" && !isProfessor ? <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground"><AlertTriangle className="size-4" /> A original permanece no histórico como Cancelada</div> : null}
    </AppShell>
  );
}
