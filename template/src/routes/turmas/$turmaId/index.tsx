import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Bell, BookOpen, CalendarDays, ClipboardList, FilePlus2, History, MessageCircleMore, Plus, Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/turmas/$turmaId/")({
  head: () => ({ meta: appMeta("Serviços da turma", "Acesse materiais, atividades e interações no contexto da turma selecionada.") }),
  component: ClassServicesPage,
});

function ClassServicesPage() {
  const { turmaId } = Route.useParams();
  const { user, turmas, activities, setSelectedTurmaId } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  useEffect(() => setSelectedTurmaId(turmaId), [turmaId, setSelectedTurmaId]);

  if (!turma) {
    return <AppShell title="Turma não encontrada" back><Notice title="Não foi possível abrir esta turma" tone="danger">Volte para Minhas turmas e selecione uma oferta disponível.</Notice></AppShell>;
  }

  const accessible = turma.access === "liberada" || turma.access === "aprovada";
  const isProfessor = user?.role === "professor";
  const openActivities = activities.filter((item) => item.turmaId === turma.id && item.status === "Aberta").length;
  const services = [
    { to: "/turmas/$turmaId/materiais", title: "Materiais", description: "Arquivos e leituras da turma", icon: BookOpen },
    { to: "/turmas/$turmaId/atividades", title: "Atividades", description: isProfessor ? "Publicações e entregas recebidas" : `${openActivities} com prazo aberto`, icon: ClipboardList },
    { to: "/turmas/$turmaId/interacoes", title: "Interações", description: "Dúvidas e contribuições do grupo", icon: MessageCircleMore },
    { to: "/turmas/$turmaId/calendario", title: "Calendário", description: "Prazos organizados por data", icon: CalendarDays },
    ...(isProfessor ? [] : [{ to: "/turmas/$turmaId/historico" as const, title: "Histórico", description: "Seus trabalhos e versões válidas", icon: History }]),
    { to: "/turmas/$turmaId/notificacoes", title: "Notificações", description: "Avisos no contexto desta turma", icon: Bell },
  ] as const;

  return (
    <AppShell title="Serviços da turma" subtitle={isProfessor ? "Gerencie conteúdos e acompanhe a participação" : "Tudo o que você precisa, em um só lugar"} turma={turma} back>
      {!accessible ? <Notice title="Acesso ainda não liberado" tone="warning">Acompanhe sua solicitação. Os serviços ficam disponíveis somente após a aprovação.</Notice> : (
        <>
          {turma.status === "Encerrada" ? <div className="mb-5"><Notice title="Modo de consulta">Esta turma está encerrada. Você pode ler os conteúdos, mas não pode enviar trabalhos.</Notice></div> : null}
          <SectionTitle title="O que você quer fazer?" detail="Selecione um serviço" />
          <div className="grid grid-cols-2 gap-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link key={service.to} to={service.to} params={{ turmaId }} className="group rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <Card className="flex h-full min-h-40 flex-col transition-all group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-card-hover">
                    <span className="grid size-11 place-items-center rounded-2xl bg-accent text-primary"><Icon className="size-5" strokeWidth={2.2} /></span>
                    <h2 className="mt-4 text-sm font-extrabold">{service.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{service.description}</p>
                  </Card>
                </Link>
              );
            })}
          </div>

          {isProfessor && turma.status === "Em andamento" ? (
            <div className="mt-7">
              <SectionTitle title="Ações do professor" detail="Publique novos conteúdos nesta turma" />
              <div className="grid gap-3">
                <Link to="/turmas/$turmaId/publicar-material" params={{ turmaId }} className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-primary p-4 text-primary-foreground shadow-button">
                  <Upload className="size-5" /><span className="text-sm font-extrabold">Publicar material</span><Plus className="size-5" />
                </Link>
                <Link to="/turmas/$turmaId/publicar-atividade" params={{ turmaId }} search={{}} className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-primary/25 bg-accent p-4 text-primary">
                  <FilePlus2 className="size-5" /><span className="text-sm font-extrabold">Publicar atividade</span><Plus className="size-5" />
                </Link>
              </div>
            </div>
          ) : null}

          <div className="mt-7 rounded-2xl bg-muted p-4">
            <div className="flex items-center justify-between gap-3">
              <div><p className="text-xs font-bold text-muted-foreground">Contexto da navegação</p><p className="mt-1 text-sm font-extrabold">{turma.disciplina}</p></div>
              <Badge tone="info">{turma.turma}</Badge>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">A disciplina, a turma e o semestre acompanham você em todos os serviços.</p>
          </div>
        </>
      )}
    </AppShell>
  );
}
