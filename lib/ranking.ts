export type SortMode = "top" | "new";
export function normalizeSort(input: string | null): SortMode {
  if (input === "new") return "new";
  return "top";
}
