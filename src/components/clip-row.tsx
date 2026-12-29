import { Link } from "@tanstack/react-router";
import { formatCount, locById, occById, streamById, type Clip } from "@/lib/archive";

export function ClipRow({ clip }: { clip: Clip }) {
  const occ = clip.occurrenceId ? occById(clip.occurrenceId) : undefined;
  const stream = occ ? streamById(occ.streamId) : undefined;
  const loc = occ ? locById(occ.locationId) : undefined;
  return (
    <Link
      to="/clips/$id"
      params={{ id: clip.id }}
      className="grid gap-2 border-b border-border py-4 sm:grid-cols-[1fr_auto] sm:items-baseline"
    >
      <div>
        <div className="font-medium text-fg">{clip.title}</div>
        <div className="mt-1 text-sm text-muted">
          {clip.source} · {clip.postedBy} · {clip.postedAt}
          {stream ? ` · ${stream.title}` : " · unmatched"}
          {loc ? ` · ${loc.city}` : ""}
          {occ ? ` · ${occ.start}` : ""}
        </div>
      </div>
      <div className="font-mono text-xs text-muted">
        {formatCount(clip.views)} views · {formatCount(clip.likes)} likes
      </div>
    </Link>
  );
}
