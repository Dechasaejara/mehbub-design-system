import { DashboardShell } from "./_components/DashboardShell";
import { NotFoundLayout } from "./_components/StatusPages";

export default function NotFoundPage() {
  return (
    <DashboardShell>
      <div className="content-wrap route-content">
        <NotFoundLayout
          code="404"
          title="That page isn’t here"
          description="The address may be out of date, or the page may have moved."
          actionHref="/"
          actionLabel="Return to brand library"
        />
      </div>
    </DashboardShell>
  );
}
