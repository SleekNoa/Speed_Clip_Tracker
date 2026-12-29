import { createFileRoute } from "@tanstack/react-router";
import { occurrences, streamById } from "@/lib/archive";
import { useArchive } from "@/lib/store";
import { useClips } from "@/lib/use-clips";

export const Route = createFileRoute("/unmatched")({ component: Queue });

function Queue() {
  const clips = useClips();
  const assign = useArchive((s) => s.assign);
  const open = clips.filter((c) => !c.occurrenceId);

  return (
    <div>
      <h1 className="font-display text-4xl">Unmatched</h1>
      <p className="mt-2 max-w-xl text-muted">
        Phase 3A would propose these from transcript overlap. Here you assign them by hand. Choices stay in this browser.
      </p>
      {open.length === 0 && <p className="mt-8 text-fg">Queue clear.</p>}
      <ul className="mt-6 space-y-4">
        {open.map((c) => (
          <li key={c.id} className="rounded-xl border border-border bg-surface p-4">
            <div className="font-medium">{c.title}</div>
            <p className="mt-1 text-sm text-muted">“{c.transcript}”</p>
            <p className="mt-1 font-mono text-xs text-muted">{c.source} · {c.postedBy} · {c.postedAt}</p>
            <label className="mt-3 block text-sm text-muted">
              Occurrence
              <select
                className="mt-1 w-full rounded-lg border border-border bg-bg px-3 py-3 text-fg"
                defaultValue=""
                onChange={(e) => e.target.value && assign(c.id, e.target.value)}
              >
                <option value="">Leave unmatched</option>
                {occurrences.map((o) => (
                  <option key={o.id} value={o.id}>
                    {streamById(o.streamId).date} · {o.title}
                  </option>
                ))}
              </select>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
