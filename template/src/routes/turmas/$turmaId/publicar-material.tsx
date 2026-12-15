import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, FileUp, Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button, Card, Field, FileRow, Notice } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/turmas/$turmaId/publicar-material")({
  head: () => ({ meta: appMeta("Publicar material", "Publique um arquivo com título e turma identificados.") }),
  component: PublishMaterialPage,
});

function PublishMaterialPage() {
  const { turmaId } = Route.useParams();
  const { user, turmas, publishMaterial } = useDemo();
  const [title, setTitle] = useState("");
  const [fileName, setFileName] = useState("");
  const [done, setDone] = useState(false);
  const turma = turmas.find((item) => item.id === turmaId);
  if (!turma) return <AppShell title="Publicar material" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;
  if (user?.role !== "professor") return <AppShell title="Publicar material" turma={turma} back><Notice title="Ação exclusiva do professor" tone="warning">Entre com a conta de demonstração do professor para publicar conteúdos.</Notice></AppShell>;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !fileName) return;
    publishMaterial(turmaId, title.trim(), fileName);
    setDone(true);
  }

  return (
    <AppShell title="Publicar material" subtitle="Disponibilize uma nova leitura" turma={turma} back>
      {done ? (
        <div className="grid gap-4">
          <div className="grid justify-items-center py-5 text-center"><span className="grid size-16 place-items-center rounded-full bg-success-soft text-success"><CheckCircle2 className="size-8" /></span><h2 className="mt-4 text-xl font-black">Material publicado</h2><p className="mt-2 text-sm text-muted-foreground">A turma já pode consultar este conteúdo.</p></div>
          <Card><h2 className="font-extrabold">{title}</h2><div className="mt-3"><FileRow name={fileName} detail={`${turma.turma} · ${turma.semestre}`} /></div></Card>
          <Link to="/turmas/$turmaId/materiais" params={{ turmaId }} search={{ q: "" }} className="flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground">Ver materiais da turma</Link>
          <Button variant="secondary" onClick={() => { setDone(false); setTitle(""); setFileName(""); }}>Publicar outro material</Button>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-5">
          <Card className="bg-muted/60"><p className="text-xs font-bold text-muted-foreground">Turma de destino</p><p className="mt-1 text-sm font-extrabold">{turma.disciplina}</p><p className="mt-1 text-xs text-muted-foreground">{turma.turma} · {turma.semestre}</p></Card>
          <Field label="Título do material" placeholder="Ex.: Roteiro da aula 8" value={title} onChange={(event) => setTitle(event.target.value)} required />
          <label className="grid cursor-pointer justify-items-center rounded-2xl border border-dashed border-primary/40 bg-accent/40 px-5 py-8 text-center focus-within:outline-2 focus-within:outline-ring">
            <FileUp className="size-8 text-primary" /><span className="mt-3 text-sm font-extrabold">Selecionar arquivo</span><span className="mt-1 text-xs text-muted-foreground">PDF, DOC ou PPT · arquivo fictício</span>
            <input type="file" className="sr-only" accept=".pdf,.doc,.docx,.ppt,.pptx" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} required={!fileName} />
          </label>
          {fileName ? <FileRow name={fileName} detail="Arquivo selecionado para publicação" /> : null}
          <Button type="submit" disabled={!title.trim() || !fileName}><Upload className="size-4" /> Confirmar publicação</Button>
        </form>
      )}
    </AppShell>
  );
}
