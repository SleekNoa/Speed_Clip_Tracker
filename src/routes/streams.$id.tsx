import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipRow } from "@/components/clip-row";
import { locById, occurrences, streams } from "@/lib/archive";
import { useClips } from "@/lib/use-clips";

export const Route = createFileRoute("/streams/$id")({ component: StreamPage });

function StreamPage() {
  const { id } = Route.useParams();
  const stream = streams.find((s) => s.id === id);
  const clips = useClips();
  if (!stream) return <p>Unknown stream.</p>;
  const occs = occurrences.filter((o) => o.streamId === stream.id).sort((a, b) => a.startSec - b.startSec);
  const cities = [...new Set(occs.map((o) => locById(o.locationId).city))];

  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{stream.tour}</p>
        <h1 className="mt-2 font-display text-4xl">{stream.title}</h1>
        <p className="mt-2 text-muted">{stream.date} · {stream.durationHours} hours · {cities.join(", ")}</p>
        <a href={stream.url} className="mt-3 inline-block text-sm text-primary" target="_blank" rel="noreferrer">View full stream</a>
      </header>
      <section>
        <h2 className="font-display text-2xl">Timeline</h2>
        <ol className="mt-3 border-l border-border pl-4">
          {occs.map((o) => {
            const loc = locById(o.locationId);
            const related = clips.filter((c) => c.occurrenceId === o.id);
            return (
              <li key={o.id} className="relative pb-6">
                <span className="absolute -left-[21px] top-1 size-2 rounded-full bg-primary" />
                <div className="font-mono text-xs text-accent">{o.start} – {o.end}</div>
                <div className="text-lg text-fg">{o.title}</div>
                <div className="text-sm text-muted">{loc.venue ? `${loc.venue}, ` : ""}{loc.city} · {related.length} clips</div>
                <p className="mt-1 max-w-xl text-sm text-muted">{o.description}</p>
                <div className="mt-2">
                  {related.map((c) => <ClipRow key={c.id} clip={c} />)}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      <Link to="/streams" className="text-sm text-muted">All streams</Link>
    </div>
  );
}
