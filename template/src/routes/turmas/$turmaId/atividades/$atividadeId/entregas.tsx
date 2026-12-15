import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowLeft, CheckCircle2, FileCheck2, Inbox } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, EmptyState, FileRow, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ aluno: z.string().default("").catch("") });

export const Route = createFileRoute("/turmas/$turmaId/atividades/$atividadeId/entregas")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Entregas recebidas", "Confira os alunos, os arquivos válidos e os horários de recebimento.") }),
  component: DeliveriesPage,
});

function DeliveriesPage() {
  const { turmaId, atividadeId } = Route.useParams();
  const { aluno } = Route.useSearch();
  const { user, turmas, activities, deliveries } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  const activity = activities.find((item) => item.id === atividadeId);
  const classDeliveries = deliveries.filter((item) => item.atividadeId === atividadeId);
  const selected = classDeliveries.find((item) => item.aluno === aluno);

  if (!turma || !activity) return <AppShell title="Entregas" back><Notice title="Atividade não encontrada" tone="danger" /></AppShell>;
  if (user?.role !== "professor") return <AppShell title="Entregas recebidas" turma={turma} back><Notice title="Consulta exclusiva do professor" tone="warning">A versão válida dos trabalhos dos alunos aparece somente no perfil docente.</Notice></AppShell>;

  return (
    <AppShell title={selected ? "Detalhes da entrega" : "Entregas recebidas"} subtitle={activity.titulo} turma={turma} back>
      {selected ? (
        <div className="grid gap-4">
          <Card>
            <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold text-muted-foreground">Aluno</p><h2 className="mt-1 text-lg font-black">{selected.aluno}</h2></div><Badge tone="success"><CheckCircle2 className="size-3" /> Recebida</Badge></div>
            <div className="mt-5 rounded-2xl border border-success/30 bg-success-soft/50 p-4"><p className="text-xs font-extrabold uppercase tracking-wider text-success">Versão válida · V{selected.versao}</p><div className="mt-3"><FileRow name={selected.arquivo} detail={`Recebido em ${selected.recebidoEm}`} /></div></div>
            <dl className="mt-5 grid gap-3 text-xs"><div className="flex justify-between gap-4"><dt className="text-muted-foreground">Turma</dt><dd className="text-right font-bold">{turma.turma} · {turma.semestre}</dd></div><div className="flex justify-between gap-4"><dt className="text-muted-foreground">Prazo</dt><dd className="text-right font-bold">{activity.prazo}</dd></div></dl>
          </Card>
          <Notice title="Versão confirmada pelo aluno" tone="success">Em caso de falha no reenvio, esta lista mantém a versão válida anterior.</Notice>
          <Link to="/turmas/$turmaId/atividades/$atividadeId/entregas" params={{ turmaId, atividadeId }} search={{ aluno: "" }} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold"><ArrowLeft className="size-4" /> Voltar às entregas</Link>
        </div>
      ) : (
        <>
          <SectionTitle title="Trabalhos da atividade" detail={`${classDeliveries.length} ${classDeliveries.length === 1 ? "aluno com entrega" : "alunos com entrega"}`} />
          {classDeliveries.length === 0 ? <EmptyState icon={<Inbox className="size-6" />} title="Nenhuma entrega recebida" description="Quando a aluna confirmar o envio, o mesmo arquivo e horário aparecerão nesta lista." /> : (
            <div className="grid gap-3">
              {classDeliveries.map((delivery) => (
                <Link key={delivery.id} to="/turmas/$turmaId/atividades/$atividadeId/entregas" params={{ turmaId, atividadeId }} search={{ aluno: delivery.aluno }} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <Card className="transition-all group-hover:border-primary/40">
                    <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="text-sm font-extrabold">{delivery.aluno}</h2><p className="mt-1 break-words text-xs text-muted-foreground">{delivery.arquivo}</p></div><Badge tone="success">V{delivery.versao} válida</Badge></div>
                    <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><FileCheck2 className="size-4 text-primary" /> {delivery.recebidoEm}</p>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </AppShell>
  );
}
