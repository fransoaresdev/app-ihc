import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Check, Download, FileText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, LoadingState, Notice } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ q: z.string().default("").catch("") });

export const Route = createFileRoute("/turmas/$turmaId/materiais/$materialId")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Leitura do material", "Consulte o arquivo com a identificação da disciplina, turma e semestre.") }),
  component: MaterialDetailPage,
});

function MaterialDetailPage() {
  const { turmaId, materialId } = Route.useParams();
  const { q } = Route.useSearch();
  const { turmas, materials, saveMaterial } = useDemo();
  const [loading, setLoading] = useState(true);
  const turma = turmas.find((item) => item.id === turmaId);
  const material = materials.find((item) => item.id === materialId && item.turmaId === turmaId);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, [materialId]);

  if (!turma || !material) return <AppShell title="Material indisponível" turma={turma} back><Notice title="Não foi possível localizar este material" tone="danger">Ele pode pertencer a outra turma. Volte à busca para conferir o contexto.</Notice></AppShell>;

  return (
    <AppShell title={material.titulo} subtitle={`${material.paginas} ${material.paginas === 1 ? "página" : "páginas"} · PDF`} turma={turma} back>
      {loading ? <LoadingState label="Carregando material" /> : (
        <div className="grid gap-4">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge tone="info">Semestre {turma.semestre}</Badge>
              {material.saved ? <Badge tone="success"><Check className="size-3" /> Baixado (local)</Badge> : null}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{material.descricao}</p>
            <div className="mt-5 border-t border-border pt-5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-primary">Página 1 de {material.paginas}</p>
              <h2 className="mt-3 text-xl font-black tracking-tight">{material.titulo}</h2>
              <div className="mt-4 grid gap-4">
                {material.conteudo.map((paragraph, index) => (
                  <div key={paragraph} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"><span className="grid size-6 place-items-center rounded-full bg-accent text-xs font-extrabold text-primary">{index + 1}</span><p className="text-sm leading-7 text-foreground">{paragraph}</p></div>
                ))}
              </div>
            </div>
          </Card>
          <Card className="bg-muted/60">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3"><FileText className="size-5 text-primary" /><div className="min-w-0"><p className="break-words text-xs font-bold">{material.arquivo}</p><p className="mt-1 text-[11px] text-muted-foreground">{material.tamanho}</p></div></div>
          </Card>
          {!material.saved ? <Button onClick={() => saveMaterial(material.id)}><Download className="size-4" /> Baixar para este aparelho</Button> : <Notice title="Baixado neste aparelho" tone="success">A cópia local deste material está disponível.</Notice>}
        </div>
      )}
      <Link to="/turmas/$turmaId/materiais" params={{ turmaId }} search={{ q }} className="mt-5 flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-bold text-foreground">Voltar a materiais{q ? " e aos resultados" : ""}</Link>
    </AppShell>
  );
}
