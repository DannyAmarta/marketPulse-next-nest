export default function Loading() {
  return (
    <div className="space-y-4 mp-fade-in">
      <div className="h-6 w-40 rounded bg-zinc-900/70 mp-skeleton" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-28 rounded-xl border border-zinc-800 bg-black/60 mp-skeleton" />
        <div className="h-28 rounded-xl border border-zinc-800 bg-black/60 mp-skeleton" />
        <div className="h-28 rounded-xl border border-zinc-800 bg-black/60 mp-skeleton" />
      </div>
      <div className="h-40 rounded-xl border border-zinc-800 bg-black/60 mp-skeleton" />
    </div>
  );
}

