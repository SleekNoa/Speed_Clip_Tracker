import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ClipRow } from "@/components/clip-row";
import { searchClips, streams, occurrences, locations, type SearchMode } from "@/lib/archive";
import { useClips } from "@/lib/use-clips";

export const Route = createFileRoute("/")({ component: Home });

const modes: { id: SearchMode; label: string; hint: string }[] = [
  { id: "metadata", label: "Metadata", hint: "Titles, tags, stream names" },
  { id: "semantic", label: "Semantic", hint: "Meaning, not exact words" },
  { id: "temporal", label: "Temporal", hint: "When and where, not the joke" },
];

const prompts: Record<SearchMode, string[]> = {
  metadata: ["China fan chase", "Shibuya", "karaoke"],
  semantic: ["surrounded by fans at a train station in the rain", "froze in the middle of a crossing"],
  temporal: ["China May 2026", "Japan June", "Lisbon July"],
};

function Home() {
  const clips = useClips();
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<SearchMode>("semantic");
  const nav = useNavigate();
  const results = useMemo(() => searchClips(clips, q, mode), [clips, q, mode]);

  return (
    <div className="space-y-10">
      <section className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Demo archive · not a live scrape</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-fg sm:text-5xl">
          Every clip is a moment in the stream, not a loose file.
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Occurrences group every upload of the same event. Search by words, by meaning, or by when it happened.
        </p>
      </section>

      <section className="rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-wrap gap-2">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-full px-3 py-2 text-sm ${mode === m.id ? "bg-primary text-primary-fg" : "bg-surface-2 text-muted"}`}
            >
              {m.label}
            </button>
          ))}
          <span className="self-center text-sm text-muted">{modes.find((m) => m.id === mode)?.hint}</span>
        </div>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            nav({ to: "/clips", search: { q, mode } });
          }}
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={prompts[mode][0]}
            className="min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 py-3 text-fg outline-none placeholder:text-muted"
          />
          <button type="submit" className="rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-fg">
            Open list
          </button>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {prompts[mode].map((p) => (
            <button key={p} type="button" onClick={() => setQ(p)} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
              {p}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {(q ? results : clips.filter((c) => c.occurrenceId).slice(0, 4)).map((c) => (
            <ClipRow key={c.id} clip={c} />
          ))}
          {q && results.length === 0 && <p className="py-6 text-sm text-muted">Nothing in this demo set. Try another prompt.</p>}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          [String(clips.length), "clips"],
          [String(occurrences.length), "occurrences"],
          [String(new Set(locations.map((l) => l.country)).size), "countries"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-xl border border-border bg-surface px-4 py-5">
            <div className="font-display text-3xl">{n}</div>
            <div className="text-sm text-muted">{l}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="font-display text-2xl">Tours in the ledger</h2>
        <ul className="mt-3 divide-y divide-border border-y border-border">
          {streams.map((s) => (
            <li key={s.id}>
              <Link to="/streams/$id" params={{ id: s.id }} className="flex items-baseline justify-between py-3">
                <span>
                  <span className="text-fg">{s.title}</span>
                  <span className="ml-2 text-sm text-muted">{s.tour}</span>
                </span>
                <span className="font-mono text-xs text-muted">{s.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
