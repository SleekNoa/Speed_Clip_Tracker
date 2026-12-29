import { createFileRoute, Link } from "@tanstack/react-router";
import { occurrences, streams } from "@/lib/archive";
import { useClips } from "@/lib/use-clips";

export const Route = createFileRoute("/streams")({ component: StreamsPage });

function StreamsPage() {
  const clips = useClips();
  const tours = [...new Set(streams.map((s) => s.tour))];
  return (
    <div>
      <h1 className="font-display text-4xl">Streams</h1>
      <div className="mt-6 space-y-8">
        {tours.map((tour) => (
          <section key={tour}>
            <h2 className="text-sm uppercase tracking-widest text-accent">{tour}</h2>
            <ul className="mt-2 divide-y divide-border border-y border-border">
              {streams.filter((s) => s.tour === tour).map((s) => {
                const occs = occurrences.filter((o) => o.streamId === s.id);
                const n = clips.filter((c) => c.occurrenceId && occs.some((o) => o.id === c.occurrenceId)).length;
                return (
                  <li key={s.id}>
                    <Link to="/streams/$id" params={{ id: s.id }} className="flex items-baseline justify-between gap-4 py-3">
                      <span>
                        <span className="text-fg">{s.title}</span>
                        <span className="ml-2 text-sm text-muted">{s.durationHours}h · {occs.length} occurrences · {n} clips</span>
                      </span>
                      <span className="font-mono text-xs text-muted">{s.date}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
