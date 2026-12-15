import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/solicitacoes")({
  component: AdminRequestsLayout,
});

function AdminRequestsLayout() {
  return <Outlet />;
}
