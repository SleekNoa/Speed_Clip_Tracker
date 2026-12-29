import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ClipRow } from "@/components/clip-row";
import { locById, locations, occById, searchClips, type SearchMode, type Source } from "@/lib/archive";
import { useClips } from "@/lib/use-clips";

type Search = { q?: string; mode?: SearchMode };

export const Route = createFileRoute("/clips")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" ? s.q : "",
    mode: s.mode === "semantic" || s.mode === "temporal" || s.mode === "metadata" ? s.mode : "metadata",
  }),
  component: ClipsPage,
});

function ClipsPage() {
  const { q: initialQ, mode: initialMode } = Route.useSearch();
  const clips = useClips();
  const [q, setQ] = useState(initialQ ?? "");
  const [mode, setMode] = useState<SearchMode>(initialMode ?? "metadata");
  const [source, setSource] = useState<Source | "all">("all");
  const [country, setCountry] = useState("all");
  const [sort, setSort] = useState<"views" | "likes" | "date">("views");
  const countries = [...new Set(locations.map((l) => l.country))];

  const list = useMemo(() => {
    let rows = searchClips(clips, q, mode);
    if (source !== "all") rows = rows.filter((c) => c.source === source);
    if (country !== "all") {
      rows = rows.filter((c) => {
        if (!c.occurrenceId) return false;
        const occ = occById(c.occurrenceId);
        return occ ? locById(occ.locationId).country === country : false;
      });
    }
    const sorted = [...rows].sort((a, b) =>
      sort === "date" ? b.postedAt.localeCompare(a.postedAt) : sort === "likes" ? b.likes - a.likes : b.views - a.views,
    );
    return sorted;
  }, [clips, q, mode, source, country, sort]);

  return (
    <div>
      <h1 className="font-display text-4xl">Clips</h1>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <input value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-3" placeholder="Search" />
        <select value={mode} onChange={(e) => setMode(e.target.value as SearchMode)} className="rounded-lg border border-border bg-surface px-3 py-3">
          <option value="metadata">Metadata</option>
          <option value="semantic">Semantic</option>
          <option value="temporal">Temporal</option>
        </select>
        <select value={source} onChange={(e) => setSource(e.target.value as Source | "all")} className="rounded-lg border border-border bg-surface px-3 py-3">
          <option value="all">All sources</option>
          <option value="twitter">Twitter</option>
          <option value="youtube">YouTube</option>
          <option value="shorts">Shorts</option>
          <option value="tiktok">TikTok</option>
          <option value="reddit">Reddit</option>
        </select>
        <select value={country} onChange={(e) => setCountry(e.target.value)} className="rounded-lg border border-border bg-surface px-3 py-3">
          <option value="all">All countries</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-lg border border-border bg-surface px-3 py-3">
          <option value="views">Most viewed</option>
          <option value="likes">Most liked</option>
          <option value="date">Newest</option>
        </select>
      </div>
      <p className="mt-3 text-sm text-muted">{list.length} records</p>
      <div className="mt-2">
        {list.map((c) => <ClipRow key={c.id} clip={c} />)}
      </div>
    </div>
  );
}
