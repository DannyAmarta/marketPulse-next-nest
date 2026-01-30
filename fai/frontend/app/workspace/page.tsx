export default function WorkspacePage() {
  return (
    <div className="space-y-4 mp-fade-up">
      <header className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-emerald-400">
          Workspaces
        </p>
        <h1 className="text-xl font-semibold text-zinc-50">
          Teams, views & projects
        </h1>
        <p className="text-xs text-zinc-400">
          Group products, alerts and dashboards into workspaces for different
          teams or clients. This page will connect to your user, workspace and
          subscription services.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3 mp-fade-up-slow text-xs text-zinc-300">
        <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 md:col-span-2 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-500/70">
          <p className="font-medium text-zinc-200">Workspace overview</p>
          <p className="mt-1 text-zinc-400">
            Placeholder for a list of workspaces with role, number of products,
            active alerts and last activity timestamp.
          </p>
        </div>
        <div className="space-y-3">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
            <p className="font-semibold text-[11px] text-zinc-200">
              Access & roles
            </p>
            <p className="mt-1 text-zinc-400">
              Viewer vs editor vs admin roles per workspace, backed by your
              user/session layer.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3">
            <p className="font-semibold text-[11px] text-zinc-200">
              Subscription tier
            </p>
            <p className="mt-1 text-zinc-400">
              Show which plan each workspace is on (Free, Pro, Enterprise) and
              which features are unlocked.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

