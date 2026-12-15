import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MessageCircleMore, Send, UsersRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, Notice, SectionTitle, TextArea } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/turmas/$turmaId/interacoes/$contribuicaoId")({
  head: () => ({ meta: appMeta("Discussão da contribuição", "Leia a contribuição do grupo e publique comentários com autoria.") }),
  component: ContributionPage,
});

function ContributionPage() {
  const { turmaId, contribuicaoId } = Route.useParams();
  const { user, turmas, activities, contributions, addComment } = useDemo();
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);
  const turma = turmas.find((item) => item.id === turmaId);
  const contribution = contributions.find((item) => item.id === contribuicaoId);
  const activity = activities.find((item) => item.id === contribution?.atividadeId);
  const allowed = contribution?.membros.includes(user?.name ?? "") && activity?.turmaId === turmaId;

  if (!turma || !contribution || !allowed) return <AppShell title="Discussão restrita" turma={turma} back><Notice title="Você não participa deste grupo" tone="warning">Contribuições e comentários são visíveis somente para alunos e professor cadastrados no grupo.</Notice></AppShell>;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!comment.trim()) return;
    addComment(contribution!.id, comment.trim());
    setComment("");
    setSent(true);
  }

  return (
    <AppShell title="Discussão do grupo" subtitle={activity?.titulo} turma={turma} back>
      <Card>
        <div className="flex flex-wrap gap-2"><Badge tone="info"><UsersRound className="size-3" /> {contribution.grupo}</Badge><Badge>Contribuição</Badge></div>
        <h2 className="mt-4 text-lg font-black leading-snug">{contribution.titulo}</h2>
        <p className="mt-1 text-xs font-bold text-muted-foreground">Publicada por {contribution.autor}</p>
        <p className="mt-4 text-sm leading-7">{contribution.texto}</p>
      </Card>

      <div className="mt-6">
        <SectionTitle title="Comentários" detail={`${contribution.comentarios.length} ${contribution.comentarios.length === 1 ? "mensagem nesta discussão" : "mensagens nesta discussão"}`} />
        {sent ? <div className="mb-3"><Notice title="Comentário publicado" tone="success">Sua mensagem aparece abaixo da contribuição de origem, com sua autoria.</Notice></div> : null}
        <div className="grid gap-3">
          {contribution.comentarios.map((item) => <Card key={item.id} className={item.autor === user?.name ? "border-primary/30 bg-accent/30" : ""}><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-extrabold text-primary">{item.autor}</p><p className="text-[10px] text-muted-foreground">{item.horario}</p></div><p className="mt-2 text-sm leading-relaxed">{item.texto}</p></Card>)}
        </div>
      </div>

      <Card className="mt-5">
        <form onSubmit={submit} className="grid gap-3">
          <TextArea label="Comentar contribuição" value={comment} onChange={(event) => { setComment(event.target.value); setSent(false); }} placeholder={`Comentar como ${user?.name}`} required />
          <Button type="submit" disabled={!comment.trim()}><Send className="size-4" /> Publicar comentário</Button>
        </form>
      </Card>
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-muted-foreground"><MessageCircleMore className="size-4" /> Visível apenas para os participantes do {contribution.grupo}</p>
    </AppShell>
  );
}
