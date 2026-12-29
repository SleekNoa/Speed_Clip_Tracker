import { useMemo } from "react";
import { clips as seed } from "./archive";
import { useArchive } from "./store";

export function useClips() {
  const overrides = useArchive((s) => s.overrides);
  return useMemo(
    () => seed.map((c) => (overrides[c.id] ? { ...c, occurrenceId: overrides[c.id].occurrenceId } : c)),
    [overrides],
  );
}
