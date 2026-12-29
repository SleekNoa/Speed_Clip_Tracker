export type Source = "youtube" | "shorts" | "twitter" | "tiktok" | "reddit";

export type Location = {
  id: string;
  country: string;
  region?: string;
  city: string;
  venue?: string;
  lat: number;
  lng: number;
  confidence: number;
  source: "manual" | "title" | "transcript";
};

export type Stream = {
  id: string;
  title: string;
  tour: string;
  platform: "youtube";
  url: string;
  date: string;
  durationHours: number;
  cityIds: string[];
};

export type Occurrence = {
  id: string;
  title: string;
  streamId: string;
  locationId: string;
  start: string;
  end: string;
  startSec: number;
  endSec: number;
  description: string;
  people: string[];
};

export type Clip = {
  id: string;
  title: string;
  source: Source;
  sourceUrl: string;
  postedBy: string;
  postedAt: string;
  views: number;
  likes: number;
  tags: string[];
  transcript: string;
  occurrenceId: string | null;
  durationSec: number;
};

export const locations: Location[] = [
  { id: "shanghai-station", country: "China", region: "Shanghai", city: "Shanghai", venue: "Shanghai Railway Station", lat: 31.2496, lng: 121.455, confidence: 0.94, source: "manual" },
  { id: "shanghai-mall", country: "China", city: "Shanghai", venue: "Nanjing Road Mall", lat: 31.236, lng: 121.474, confidence: 0.81, source: "title" },
  { id: "beijing-uni", country: "China", city: "Beijing", venue: "Campus quad", lat: 39.986, lng: 116.306, confidence: 0.77, source: "transcript" },
  { id: "tokyo-shibuya", country: "Japan", city: "Tokyo", venue: "Shibuya Crossing", lat: 35.6595, lng: 139.7004, confidence: 0.96, source: "manual" },
  { id: "osaka-doton", country: "Japan", city: "Osaka", venue: "Dotonbori", lat: 34.6687, lng: 135.5013, confidence: 0.88, source: "title" },
  { id: "lisbon-street", country: "Portugal", city: "Lisbon", venue: "Baixa street", lat: 38.713, lng: -9.139, confidence: 0.7, source: "transcript" },
];

export const streams: Stream[] = [
  { id: "china-d2", title: "IRL China Day 2", tour: "China Tour 2026", platform: "youtube", url: "https://www.youtube.com/watch?v=demo-china-d2", date: "2026-05-14", durationHours: 9.4, cityIds: ["shanghai-station", "shanghai-mall"] },
  { id: "china-d4", title: "IRL China Day 4 — Beijing", tour: "China Tour 2026", platform: "youtube", url: "https://www.youtube.com/watch?v=demo-china-d4", date: "2026-05-16", durationHours: 8.1, cityIds: ["beijing-uni"] },
  { id: "japan-d1", title: "Japan Arrival — Shibuya", tour: "Japan Tour 2026", platform: "youtube", url: "https://www.youtube.com/watch?v=demo-japan-d1", date: "2026-06-02", durationHours: 7.2, cityIds: ["tokyo-shibuya"] },
  { id: "japan-d3", title: "Osaka Night Walk", tour: "Japan Tour 2026", platform: "youtube", url: "https://www.youtube.com/watch?v=demo-japan-d3", date: "2026-06-04", durationHours: 6.5, cityIds: ["osaka-doton"] },
  { id: "eu-d1", title: "Europe Open — Lisbon", tour: "Europe Tour 2026", platform: "youtube", url: "https://www.youtube.com/watch?v=demo-eu-d1", date: "2026-07-11", durationHours: 8, cityIds: ["lisbon-street"] },
];

export const occurrences: Occurrence[] = [
  { id: "occ-station", title: "Fans surround Speed at Shanghai station", streamId: "china-d2", locationId: "shanghai-station", start: "02:13:45", end: "02:16:02", startSec: 8025, endSec: 8162, description: "A crowd forms on the concourse. Security opens a lane. Rain starts halfway through.", people: ["local fans"] },
  { id: "occ-mall", title: "Mall food-court karaoke", streamId: "china-d2", locationId: "shanghai-mall", start: "04:41:10", end: "04:48:33", startSec: 16870, endSec: 17313, description: "Impromptu karaoke after lunch. A student group joins the chorus.", people: ["students"] },
  { id: "occ-campus", title: "Campus quad meet", streamId: "china-d4", locationId: "beijing-uni", start: "01:08:22", end: "01:14:05", startSec: 4102, endSec: 4445, description: "Students hand over handmade signs. Short speech, then a sprint across the lawn.", people: ["students"] },
  { id: "occ-shibuya", title: "Shibuya Crossing freeze", streamId: "japan-d1", locationId: "tokyo-shibuya", start: "00:41:18", end: "00:44:50", startSec: 2478, endSec: 2690, description: "The light changes and the scramble fills. He stops dead in the center for one cycle.", people: [] },
  { id: "occ-doton", title: "Dotonbori night run", streamId: "japan-d3", locationId: "osaka-doton", start: "03:02:11", end: "03:09:40", startSec: 10931, endSec: 11380, description: "Neon canal walk that turns into a jog. Glico sign in frame.", people: [] },
  { id: "occ-lisbon", title: "Lisbon tram hill chase", streamId: "eu-d1", locationId: "lisbon-street", start: "02:55:04", end: "02:59:18", startSec: 10504, endSec: 10758, description: "Uphill tram street. A small group keeps pace until the next square.", people: ["local fans"] },
];

export const clips: Clip[] = [
  { id: "c1", title: "Speed chased by fans in China rain", source: "twitter", sourceUrl: "https://x.com/i/status/demo1", postedBy: "@clipdesk", postedAt: "2026-05-14", views: 2400000, likes: 52342, tags: ["fans", "irl", "china", "rain", "station"], transcript: "they surrounded him at the train station in the rain security had to open a path", occurrenceId: "occ-station", durationSec: 38 },
  { id: "c2", title: "Shanghai station crowd angle 2", source: "shorts", sourceUrl: "https://youtube.com/shorts/demo2", postedBy: "SpeedCuts", postedAt: "2026-05-14", views: 890000, likes: 21011, tags: ["fans", "china", "station"], transcript: "shanghai railway the whole concourse turned around", occurrenceId: "occ-station", durationSec: 24 },
  { id: "c3", title: "Station encounter vertical", source: "tiktok", sourceUrl: "https://www.tiktok.com/@demo/video/3", postedBy: "@nightirl", postedAt: "2026-05-15", views: 4100000, likes: 310220, tags: ["china", "fans"], transcript: "bro got boxed in at the station", occurrenceId: "occ-station", durationSec: 19 },
  { id: "c4", title: "Reddit repost — station", source: "reddit", sourceUrl: "https://reddit.com/r/demo/comments/station", postedBy: "u/vodhunter", postedAt: "2026-05-16", views: 180000, likes: 4200, tags: ["china", "station"], transcript: "the rain station moment from day two", occurrenceId: "occ-station", durationSec: 42 },
  { id: "c5", title: "Karaoke in the Shanghai mall", source: "youtube", sourceUrl: "https://youtube.com/watch?v=demo-karaoke", postedBy: "HighlightBay", postedAt: "2026-05-15", views: 640000, likes: 9800, tags: ["karaoke", "mall", "china", "students"], transcript: "food court karaoke students joined the song", occurrenceId: "occ-mall", durationSec: 54 },
  { id: "c6", title: "Students mob the campus lawn", source: "twitter", sourceUrl: "https://x.com/i/status/demo6", postedBy: "@beijingcuts", postedAt: "2026-05-16", views: 1200000, likes: 44000, tags: ["students", "beijing", "china", "signs"], transcript: "handmade signs on the university quad then he sprinted", occurrenceId: "occ-campus", durationSec: 33 },
  { id: "c7", title: "Beijing speech clip", source: "shorts", sourceUrl: "https://youtube.com/shorts/demo7", postedBy: "CampusIRL", postedAt: "2026-05-16", views: 510000, likes: 8700, tags: ["beijing", "students"], transcript: "short speech to the students before the lawn sprint", occurrenceId: "occ-campus", durationSec: 21 },
  { id: "c8", title: "He just stopped in Shibuya", source: "twitter", sourceUrl: "https://x.com/i/status/demo8", postedBy: "@tokyoloop", postedAt: "2026-06-02", views: 5600000, likes: 210000, tags: ["japan", "shibuya", "crossing"], transcript: "scramble crossing he froze in the middle for a full light cycle", occurrenceId: "occ-shibuya", durationSec: 28 },
  { id: "c9", title: "Shibuya freeze — wide", source: "youtube", sourceUrl: "https://youtube.com/watch?v=demo-shibuya", postedBy: "WideAngle", postedAt: "2026-06-02", views: 980000, likes: 15400, tags: ["japan", "tokyo", "crossing"], transcript: "wide shot of shibuya he stands still while everyone moves", occurrenceId: "occ-shibuya", durationSec: 36 },
  { id: "c10", title: "Dotonbori neon jog", source: "shorts", sourceUrl: "https://youtube.com/shorts/demo10", postedBy: "OsakaNights", postedAt: "2026-06-04", views: 730000, likes: 11200, tags: ["japan", "osaka", "neon", "run"], transcript: "running along the canal under the glico sign", occurrenceId: "occ-doton", durationSec: 22 },
  { id: "c11", title: "Lisbon uphill with the tram", source: "twitter", sourceUrl: "https://x.com/i/status/demo11", postedBy: "@euroclips", postedAt: "2026-07-11", views: 450000, likes: 9100, tags: ["europe", "lisbon", "tram", "chase"], transcript: "they ran the tram hill in lisbon until the square", occurrenceId: "occ-lisbon", durationSec: 31 },
  { id: "c12", title: "unknown hotel lobby scream", source: "twitter", sourceUrl: "https://x.com/i/status/demo12", postedBy: "@rawupload", postedAt: "2026-05-17", views: 220000, likes: 3400, tags: ["china", "hotel"], transcript: "lobby full of people no idea which day", occurrenceId: null, durationSec: 16 },
  { id: "c13", title: "rain jacket closeup no context", source: "tiktok", sourceUrl: "https://www.tiktok.com/@demo/video/13", postedBy: "@cropking", postedAt: "2026-05-18", views: 90000, likes: 1200, tags: ["rain"], transcript: "yellow jacket rain someone yelling speed", occurrenceId: null, durationSec: 9 },
  { id: "c14", title: "food stall argument maybe osaka", source: "reddit", sourceUrl: "https://reddit.com/r/demo/comments/stall", postedBy: "u/whereisthis", postedAt: "2026-06-05", views: 64000, likes: 890, tags: ["food", "japan"], transcript: "arguing over takoyaki at a stall neon behind him", occurrenceId: null, durationSec: 27 },
];

export const people = ["local fans", "students"];

const SYNONYMS: Record<string, string[]> = {
  surrounded: ["crowd", "fans", "boxed", "mob", "chase", "chased"],
  chase: ["chased", "run", "running", "jog"],
  train: ["station", "railway", "concourse"],
  station: ["railway", "train", "concourse"],
  rain: ["rain", "wet"],
  students: ["campus", "university", "quad", "school"],
  karaoke: ["sing", "song", "food court"],
  crossing: ["scramble", "shibuya", "freeze"],
  neon: ["glico", "canal", "night"],
};

export type SearchMode = "metadata" | "semantic" | "temporal";

export function formatCount(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

export function youtubeAt(stream: Stream, sec: number) {
  const id = stream.url.split("v=")[1] ?? "demo";
  return `https://www.youtube.com/watch?v=${id}&t=${sec}`;
}

export function locById(id: string) {
  return locations.find((l) => l.id === id)!;
}
export function streamById(id: string) {
  return streams.find((s) => s.id === id)!;
}
export function occById(id: string) {
  return occurrences.find((o) => o.id === id);
}

function haystack(c: Clip) {
  const occ = c.occurrenceId ? occById(c.occurrenceId) : undefined;
  const stream = occ ? streamById(occ.streamId) : undefined;
  const loc = occ ? locById(occ.locationId) : undefined;
  return [
    c.title, c.tags.join(" "), c.transcript, c.postedBy, c.source,
    occ?.title ?? "", occ?.description ?? "", stream?.title ?? "", stream?.tour ?? "", stream?.date ?? "",
    loc?.city ?? "", loc?.country ?? "", loc?.venue ?? "",
  ].join(" ").toLowerCase();
}

export function searchClips(list: Clip[], q: string, mode: SearchMode): Clip[] {
  const query = q.trim().toLowerCase();
  if (!query) return list;
  if (mode === "temporal") {
    return list.filter((c) => {
      const occ = c.occurrenceId ? occById(c.occurrenceId) : undefined;
      const stream = occ ? streamById(occ.streamId) : undefined;
      const loc = occ ? locById(occ.locationId) : undefined;
      const blob = `${c.postedAt} ${stream?.date ?? ""} ${stream?.tour ?? ""} ${stream?.title ?? ""} ${loc?.city ?? ""} ${loc?.country ?? ""}`.toLowerCase();
      return query.split(/\s+/).every((w) => blob.includes(w) || monthMatch(w, blob));
    });
  }
  const terms = expand(query, mode);
  return list
    .map((c) => {
      const h = haystack(c);
      const hits = terms.filter((t) => h.includes(t)).length;
      return { c, hits };
    })
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits || b.c.views - a.c.views)
    .map((x) => x.c);
}

function expand(q: string, mode: SearchMode) {
  const words = q.split(/\s+/).filter(Boolean);
  if (mode !== "semantic") return words;
  const out = new Set(words);
  for (const w of words) {
    for (const [k, vals] of Object.entries(SYNONYMS)) {
      if (w === k || vals.includes(w)) {
        out.add(k);
        vals.forEach((v) => out.add(v));
      }
    }
  }
  return [...out];
}

const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
function monthMatch(word: string, blob: string) {
  const i = MONTHS.indexOf(word);
  if (i < 0) return false;
  const mm = String(i + 1).padStart(2, "0");
  return blob.includes(`-${mm}-`);
}
