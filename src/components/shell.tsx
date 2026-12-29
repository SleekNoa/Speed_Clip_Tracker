import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useArchive } from "@/lib/store";

const links = [
  { to: "/", label: "Search" },
  { to: "/clips", label: "Clips" },
  { to: "/streams", label: "Streams" },
  { to: "/locations", label: "Places" },
  { to: "/unmatched", label: "Unmatched" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const hydrate = useArchive((s) => s.hydrate);
  useEffect(() => { hydrate(); }, [hydrate]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link to="/" className="font-display text-xl leading-none tracking-tight text-fg">
            Moment Ledger
          </Link>
          <nav className="ml-auto flex gap-1 overflow-x-auto">
            {links.map((l) => {
              const on = l.to === "/" ? path === "/" : path.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`rounded-full px-3 py-2 text-sm ${on ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
