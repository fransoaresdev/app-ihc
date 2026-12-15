import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/turmas/$turmaId/atividades/$atividadeId")({
  component: ActivityLayout,
});

function ActivityLayout() {
  return <Outlet />;
}
