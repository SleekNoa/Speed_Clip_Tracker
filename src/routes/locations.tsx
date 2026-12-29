import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ClipRow } from "@/components/clip-row";
import { locations, locById, occurrences, occById } from "@/lib/archive";
import { useClips } from "@/lib/use-clips";

export const Route = createFileRoute("/locations")({ component: Places });

function Places() {
  const clips = useClips();
  const countries = [...new Set(locations.map((l) => l.country))];
  const [country, setCountry] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [venueId, setVenueId] = useState<string | null>(null);

  const inCountry = locations.filter((l) => l.country === country);
  const cities = [...new Set(inCountry.map((l) => l.city))];
  const venues = inCountry.filter((l) => l.city === city);
  const venue = venueId ? locations.find((l) => l.id === venueId) : undefined;
  const venueOccs = venue ? occurrences.filter((o) => o.locationId === venue.id) : [];
  const venueClips = clips.filter((c) => c.occurrenceId && venueOccs.some((o) => o.id === c.occurrenceId));

  return (
    <div>
      <h1 className="font-display text-4xl">Places</h1>
      <p className="mt-2 max-w-xl text-muted">Drill from country to city to venue. Markers stay quiet until you ask for them.</p>

      {!country && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {countries.map((c) => {
            const ids = locations.filter((l) => l.country === c).map((l) => l.id);
            const n = clips.filter((cl) => {
              const o = cl.occurrenceId ? occById(cl.occurrenceId) : undefined;
              return o && ids.includes(o.locationId);
            }).length;
            return (
              <li key={c}>
                <button type="button" onClick={() => { setCountry(c); setCity(null); setVenueId(null); }} className="w-full rounded-xl border border-border bg-surface p-4 text-left">
                  <div className="font-display text-2xl">{c}</div>
                  <div className="text-sm text-muted">{n} clips</div>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {country && !city && (
        <section className="mt-6">
          <button type="button" className="text-sm text-muted" onClick={() => setCountry(null)}>All countries</button>
          <h2 className="mt-2 font-display text-3xl">{country}</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {cities.map((name) => (
              <li key={name}>
                <button type="button" className="w-full py-3 text-left" onClick={() => setCity(name)}>{name}</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {country && city && !venue && (
        <section className="mt-6">
          <button type="button" className="text-sm text-muted" onClick={() => setCity(null)}>{country}</button>
          <h2 className="mt-2 font-display text-3xl">{city}</h2>
          <ul className="mt-4 space-y-2">
            {venues.map((v) => (
              <li key={v.id}>
                <button type="button" onClick={() => setVenueId(v.id)} className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-left">
                  <div>{v.venue ?? v.city}</div>
                  <div className="text-sm text-muted">{v.lat.toFixed(3)}, {v.lng.toFixed(3)} · {Math.round(v.confidence * 100)}% {v.source}</div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {venue && (
        <section className="mt-6">
          <button type="button" className="text-sm text-muted" onClick={() => setVenueId(null)}>{city}</button>
          <h2 className="mt-2 font-display text-3xl">{venue.venue ?? venue.city}</h2>
          <p className="text-muted">{venue.city}, {venue.country}</p>
          <ul className="mt-4">
            {venueOccs.map((o) => (
              <li key={o.id} className="border-b border-border py-3">
                <div className="font-mono text-xs text-accent">{o.start}–{o.end}</div>
                <Link to="/streams/$id" params={{ id: o.streamId }} className="text-fg">{o.title}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            {venueClips.map((c) => <ClipRow key={c.id} clip={c} />)}
          </div>
          <p className="mt-2 text-xs text-muted">Place pin data: {locById(venue.id).lat}, {locById(venue.id).lng}</p>
        </section>
      )}
    </div>
  );
}
