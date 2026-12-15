import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { BookOpen, Download, Search } from "lucide-react";
import { AppShell, HeaderSearch } from "@/components/app-shell";
import { Badge, Button, Card, EmptyState, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

const searchSchema = z.object({ q: z.string().default("").catch("") });

export const Route = createFileRoute("/turmas/$turmaId/materiais/")({
  validateSearch: searchSchema,
  head: () => ({ meta: appMeta("Materiais", "Busque leituras da turma e identifique os arquivos baixados neste aparelho.") }),
  component: MaterialsPage,
});

function MaterialsPage() {
  const { turmaId } = Route.useParams();
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/turmas/$turmaId/materiais/" });
  const { turmas, materials } = useDemo();
  const turma = turmas.find((item) => item.id === turmaId);
  const classMaterials = materials.filter((item) => item.turmaId === turmaId);
  const normalized = q.trim().toLocaleLowerCase("pt-BR");
  const filtered = classMaterials.filter((item) => !normalized || `${item.titulo} ${item.arquivo}`.toLocaleLowerCase("pt-BR").includes(normalized));

  if (!turma) return <AppShell title="Materiais" back><Notice title="Turma não encontrada" tone="danger" /></AppShell>;

  return (
    <AppShell
      title="Materiais"
      subtitle="Leituras e arquivos desta oferta"
      turma={turma}
      back
      headerAction={<HeaderSearch label="Buscar materiais" placeholder="Título ou nome do arquivo" value={q} onChange={(value) => navigate({ search: { q: value } })} />}
    >
      <div>
        <SectionTitle title={q ? "Resultados da busca" : "Todos os materiais"} detail={`${filtered.length} de ${classMaterials.length} ${classMaterials.length === 1 ? "arquivo" : "arquivos"}`} />
        {filtered.length === 0 ? (
          <EmptyState icon={<Search className="size-6" />} title="Nenhum material encontrado" description="A busca é restrita à turma selecionada. Tente outro título ou limpe o campo." action={<Button variant="secondary" size="small" onClick={() => navigate({ search: { q: "" } })}>Limpar busca</Button>} />
        ) : (
          <div className="grid gap-3">
            {filtered.map((material) => {
              return (
                <Link key={material.id} to="/turmas/$turmaId/materiais/$materialId" params={{ turmaId, materialId: material.id }} search={{ q }} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <Card className="transition-all group-hover:border-primary/40 group-hover:shadow-card-hover">
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                      <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary"><BookOpen className="size-5" /></span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap gap-2">{material.saved ? <Badge tone="success"><Download className="size-3" /> Baixado (local)</Badge> : null}</div>
                        <h2 className="mt-2 break-words text-sm font-extrabold">{material.titulo}</h2>
                        <p className="mt-1 break-words text-xs text-muted-foreground">PDF · {material.paginas} {material.paginas === 1 ? "página" : "páginas"} · {material.tamanho}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
