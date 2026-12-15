import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { MessageCircleMore, MessageCircleQuestion, MessagesSquare, Plus, Send, UsersRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, EmptyState, Notice, SectionTitle, TextArea } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({
  aba: z.string().default("duvidas").catch("duvidas"),
  atividade: z.string().default("").catch(""),
});

export const Route = createFileRoute("/turmas/$turmaId/interacoes/")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Interações", "Dúvidas vinculadas às atividades e contribuições visíveis aos grupos participantes.") }),
  component: InteractionsPage,
});

function InteractionsPage() {
  const { turmaId } = Route.useParams();
  const { aba, atividade } = Route.useSearch();
  const navigate = useNavigate({ from: "/turmas/$turmaId/interacoes/" });
  const { user, turmas, activities, doubts, contributions, addDoubt, answerDoubt } = useDemo();
  const [newQuestion, setNewQuestion] = useState("");
  const [questionActivity, setQuestionActivity] = useState(atividade || "analise-heuristica");
  const [questionSent, setQuestionSent] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);
  const turma = turmas.find((item) => item.id === turmaId);
  const classActivities = activities.filter((item) => item.turmaId === turmaId);
  const activityIds = classActivities.map((item) => item.id);
  const tab = aba === "contribuicoes" ? "contribuicoes" : "duvidas";
  const filteredDoubts = doubts.filter((item) => activityIds.includes(item.atividadeId) && (!atividade || item.atividadeId === atividade));
  const visibleContributions = contributions.filter((item) => activityIds.includes(item.atividadeId) && item.membros.includes(user?.name ?? ""));

  if (!turma) return <AppShell title="Interações" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newQuestion.trim() || !questionActivity) return;
    addDoubt(questionActivity, newQuestion.trim());
    setNewQuestion("");
    setQuestionSent(true);
    setShowForm(false);
  }

  return (
    <AppShell title="Interações" subtitle="Converse no contexto de cada atividade" turma={turma} back>
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1.5" role="tablist" aria-label="Tipo de interação">
        <Link to="/turmas/$turmaId/interacoes" params={{ turmaId }} search={{ aba: "duvidas", atividade }} role="tab" aria-selected={tab === "duvidas"} className={`flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs font-bold ${tab === "duvidas" ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`}><MessageCircleQuestion className="size-4" /> Dúvidas</Link>
        <Link to="/turmas/$turmaId/interacoes" params={{ turmaId }} search={{ aba: "contribuicoes", atividade: "" }} role="tab" aria-selected={tab === "contribuicoes"} className={`flex min-h-11 items-center justify-center gap-2 rounded-xl text-xs font-bold ${tab === "contribuicoes" ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`}><UsersRound className="size-4" /> Contribuições</Link>
      </div>

      {tab === "duvidas" ? (
        <div className="mt-6">
          <SectionTitle title={atividade ? "Dúvidas da atividade" : "Dúvidas e respostas"} detail="Cada conversa permanece vinculada à atividade de origem" action={atividade ? <Link to="/turmas/$turmaId/interacoes" params={{ turmaId }} search={{ aba: "duvidas", atividade: "" }} className="text-xs font-bold text-primary">Ver todas</Link> : undefined} />
          {questionSent ? <div className="mb-4"><Notice title="Dúvida publicada" tone="success">O professor poderá responder nesta mesma atividade.</Notice></div> : null}
          {user?.role === "aluno" && turma.status === "Em andamento" ? (
            <div className="mb-4">
              {!showForm ? <Button variant="secondary" className="w-full" onClick={() => setShowForm(true)}><Plus className="size-4" /> Publicar uma dúvida</Button> : (
                <Card>
                  <form onSubmit={submitQuestion} className="grid gap-4">
                    <label className="grid gap-2 text-sm font-bold">Atividade<select value={questionActivity} onChange={(event) => setQuestionActivity(event.target.value)} className="min-h-12 rounded-xl border border-input bg-card px-3 text-sm font-medium">{classActivities.map((item) => <option key={item.id} value={item.id}>{item.titulo}</option>)}</select></label>
                    <TextArea label="Sua dúvida" value={newQuestion} onChange={(event) => setNewQuestion(event.target.value)} placeholder="Escreva sua pergunta com clareza" required />
                    <div className="grid grid-cols-2 gap-2"><Button variant="secondary" onClick={() => setShowForm(false)}>Cancelar</Button><Button type="submit" disabled={!newQuestion.trim()}><Send className="size-4" /> Publicar</Button></div>
                  </form>
                </Card>
              )}
            </div>
          ) : null}
          {filteredDoubts.length === 0 ? <EmptyState icon={<MessageCircleQuestion className="size-6" />} title="Nenhuma dúvida por aqui" description="Publique uma pergunta e ela ficará associada à atividade selecionada." /> : (
            <div className="grid gap-3">
              {filteredDoubts.map((doubt) => {
                const activity = activities.find((item) => item.id === doubt.atividadeId);
                return (
                  <Card key={doubt.id}>
                    <Badge tone="info">{activity?.titulo ?? "Atividade"}</Badge>
                    <p className="mt-3 text-xs font-bold text-muted-foreground">{doubt.autor} perguntou</p>
                    <p className="mt-2 text-sm leading-relaxed">{doubt.texto}</p>
                    {doubt.resposta ? <div className="mt-4 rounded-xl bg-accent p-3"><p className="text-xs font-extrabold text-primary">Resposta do professor</p><p className="mt-2 text-sm leading-relaxed">{doubt.resposta}</p></div> : user?.role === "professor" ? (
                      <form className="mt-4 grid gap-2" onSubmit={(event) => { event.preventDefault(); const answer = answers[doubt.id]?.trim(); if (answer) answerDoubt(doubt.id, answer); }}><TextArea label="Responder dúvida" value={answers[doubt.id] ?? ""} onChange={(event) => setAnswers((current) => ({ ...current, [doubt.id]: event.target.value }))} placeholder="Escreva uma orientação" /><Button type="submit" size="small" disabled={!answers[doubt.id]?.trim()}><Send className="size-3.5" /> Publicar resposta</Button></form>
                    ) : <p className="mt-4 text-xs font-bold text-warning">Aguardando resposta do professor</p>}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6">
          <SectionTitle title="Contribuições dos meus grupos" detail="Somente integrantes e o professor cadastrado visualizam" />
          <div className="mb-4"><Notice title="Visibilidade por grupo">Você vê apenas as contribuições dos grupos dos quais participa.</Notice></div>
          {visibleContributions.length === 0 ? <EmptyState icon={<UsersRound className="size-6" />} title="Nenhuma contribuição disponível" description="Quando um colega do seu grupo publicar, a contribuição aparecerá nesta lista." /> : (
            <div className="grid gap-3">
              {visibleContributions.map((contribution) => {
                const activity = activities.find((item) => item.id === contribution.atividadeId);
                return (
                  <Link key={contribution.id} to="/turmas/$turmaId/interacoes/$contribuicaoId" params={{ turmaId, contribuicaoId: contribution.id }} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <Card className="transition-all group-hover:border-primary/40">
                      <div className="flex flex-wrap gap-2"><Badge tone="info"><UsersRound className="size-3" /> {contribution.grupo}</Badge><Badge>{activity?.titulo}</Badge></div>
                      <h2 className="mt-3 text-sm font-extrabold">{contribution.titulo}</h2><p className="mt-1 text-xs text-muted-foreground">Por {contribution.autor}</p>
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{contribution.texto}</p>
                      <p className="mt-4 flex items-center gap-2 text-xs font-bold text-primary"><MessagesSquare className="size-4" /> {contribution.comentarios.length} {contribution.comentarios.length === 1 ? "comentário" : "comentários"} · Comentar contribuição</p>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
