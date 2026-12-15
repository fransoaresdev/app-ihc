<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## APP-IHC architecture

- Keep all cross-profile prototype state in `src/lib/demo-store.tsx`; routes must read and mutate that shared state so student, professor and administrator views stay consistent during a session.
- Keep academic rules that can be tested independently in `src/lib/demo-rules.ts`, with focused tests under `src/test/`, because delivery validity and class access must not depend only on presentation.
- Use the mobile `AppShell` for authenticated prototype screens and its `HeaderSearch` for expandable page-specific search controls; keep filters, tabs, searches and selected calendar dates in route search params so the header stays consistent and back navigation preserves context.
- Keep routes that have child routes as layouts that render only `<Outlet />`; place their own page content in an `index.tsx` child so navigation cannot leave the parent content stuck on screen.
- This is a local, fictitious-data prototype: do not add a backend or real authentication unless the user requests production behavior.
