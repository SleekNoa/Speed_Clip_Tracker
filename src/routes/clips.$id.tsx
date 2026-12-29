import { createFileRoute, Link } from "@tanstack/react-router";
import { formatCount, locById, occById, streamById, youtubeAt, occurrences } from "@/lib/archive";
import { useArchive } from "@/lib/store";
import { useClips } from "@/lib/use-clips";

export const Route = createFileRoute("/clips/$id")({ component: ClipPage });

function ClipPage() {
  const { id } = Route.useParams();
  const clips = useClips();
  const assign = useArchive((s) => s.assign);
  const clip = clips.find((c) => c.id === id);
  if (!clip) return <p>Clip not in this demo set.</p>;
  const occ = clip.occurrenceId ? occById(clip.occurrenceId) : undefined;
  const stream = occ ? streamById(occ.streamId) : undefined;
  const loc = occ ? locById(occ.locationId) : undefined;
  const siblings = occ ? clips.filter((c) => c.occurrenceId === occ.id && c.id !== clip.id) : [];
  const windowMin = 10;

  return (
    <article className="max-w-3xl space-y-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{clip.source} · {clip.durationSec}s</p>
        <h1 className="mt-2 font-display text-4xl leading-tight">{clip.title}</h1>
        <p className="mt-2 text-muted">{clip.postedBy} · {clip.postedAt} · {formatCount(clip.views)} views · {formatCount(clip.likes)} likes</p>
      </header>

      <section className="rounded-xl border border-border bg-surface p-4">
        <h2 className="text-sm font-medium text-muted">Transcript</h2>
        <p className="mt-2 text-fg">“{clip.transcript}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {clip.tags.map((t) => <span key={t} className="rounded-full bg-surface-2 px-2 py-1 text-xs text-muted">{t}</span>)}
        </div>
        <a href={clip.sourceUrl} className="mt-4 inline-block text-sm text-primary" target="_blank" rel="noreferrer">View original post</a>
      </section>

      {occ && stream && loc ? (
        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="font-display text-2xl">Watch in context</h2>
          <p className="mt-1 text-muted">{occ.title}</p>
          <p className="mt-2 text-sm text-fg">{stream.title} · segment {occ.start}–{occ.end}</p>
          <p className="text-sm text-muted">{loc.venue ? `${loc.venue}, ` : ""}{loc.city}, {loc.country} · confidence {Math.round(loc.confidence * 100)}% · {loc.source}</p>
          <div className="mt-4">
            <div className="relative h-2 rounded-full bg-surface-2">
              <div className="absolute inset-y-0 rounded-full bg-primary" style={{ left: "28%", width: "18%" }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-xs text-muted">
              <span>−{windowMin} min</span>
              <span>{occ.start}</span>
              <span>+{windowMin} min</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a className="rounded-lg bg-primary px-3 py-2 text-primary-fg" href={youtubeAt(stream, Math.max(0, occ.startSec - windowMin * 60))} target="_blank" rel="noreferrer">
              Open stream {windowMin} min before
            </a>
            <a className="rounded-lg border border-border px-3 py-2" href={youtubeAt(stream, occ.startSec)} target="_blank" rel="noreferrer">
              Jump to {occ.start}
            </a>
            <Link to="/streams/$id" params={{ id: stream.id }} className="rounded-lg border border-border px-3 py-2">Stream page</Link>
          </div>
        </section>
      ) : (
        <section className="rounded-xl border border-danger/40 bg-surface p-4">
          <h2 className="font-display text-2xl">Unmatched</h2>
          <p className="mt-1 text-sm text-muted">Assign an occurrence. Saved in this browser only.</p>
          <select
            className="mt-3 w-full rounded-lg border border-border bg-bg px-3 py-3"
            defaultValue=""
            onChange={(e) => assign(clip.id, e.target.value || null)}
          >
            <option value="">Choose occurrence</option>
            {occurrences.map((o) => <option key={o.id} value={o.id}>{o.title}</option>)}
          </select>
        </section>
      )}

      {siblings.length > 0 && (
        <section>
          <h2 className="font-display text-2xl">Same occurrence</h2>
          {siblings.map((c) => <ClipRowLink key={c.id} id={c.id} title={c.title} meta={`${c.source} · ${c.postedBy}`} />)}
        </section>
      )}
    </article>
  );
}

function ClipRowLink({ id, title, meta }: { id: string; title: string; meta: string }) {
  return (
    <Link to="/clips/$id" params={{ id }} className="block border-b border-border py-3">
      <div>{title}</div>
      <div className="text-sm text-muted">{meta}</div>
    </Link>
  );
}
