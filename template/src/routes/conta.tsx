import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut, RotateCcw, ShieldCheck, UserRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Button, Card, Notice, SectionTitle } from "@/components/app-ui";
import { useDemo } from "@/lib/demo-store";
import { appMeta } from "@/lib/seo";

export const Route = createFileRoute("/conta")({
  head: () => ({ meta: appMeta("Minha conta", "Informações do perfil de demonstração e controles da simulação.") }),
  component: AccountPage,
});

function AccountPage() {
  const { user, logout, resetDemo } = useDemo();
  const navigate = useNavigate();
  const [reset, setReset] = useState(false);
  return (
    <AppShell title="Minha conta" subtitle="Perfil e controles da demonstração">
      <Card>
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary"><UserRound className="size-7" /></span>
          <div className="min-w-0"><h2 className="break-words text-base font-extrabold">{user?.name}</h2><p className="mt-1 break-all text-xs text-muted-foreground">{user?.email}</p></div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2"><Badge tone="info">{user?.role === "aluno" ? "Aluna" : user?.role === "professor" ? "Professor" : "Administradora"}</Badge><Badge>Conta fictícia</Badge></div>
      </Card>

      <div className="mt-6">
        <SectionTitle title="Sobre esta demonstração" />
        <Notice title="Estado compartilhado entre perfis">Entregas, publicações, comentários e decisões permanecem ao trocar de conta nesta sessão. Nada é enviado a um servidor.</Notice>
        <Card className="mt-3">
          <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" /><p className="text-xs leading-relaxed text-muted-foreground">Os dados são fictícios e servem apenas para apresentar os percursos do APP-IHC. Ao recarregar a página, a simulação volta ao início.</p></div>
        </Card>
      </div>

      <div className="mt-6 grid gap-3">
        <Button variant="secondary" onClick={() => { resetDemo(); setReset(true); }}><RotateCcw className="size-4" /> Restaurar dados da demonstração</Button>
        {reset ? <Notice title="Dados restaurados" tone="success">Os percursos voltaram ao estado inicial.</Notice> : null}
        <Button variant="danger" onClick={() => { logout(); navigate({ to: "/" }); }}><LogOut className="size-4" /> Trocar conta ou sair</Button>
      </div>
    </AppShell>
  );
}
