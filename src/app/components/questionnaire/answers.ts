/* Structured summary of a questionnaire, handed to the workspace/editor so the
 * chat can echo back exactly what the user asked for. */
export type Answers = {
  /** Project title shown in the workspace header. */
  title: string;
  /** Free-text recap of the request, shown as the user's chat message. */
  request: string;
  /** Key/value pairs shown in the "вот что я понял" summary card. */
  fields: { label: string; value: string }[];
};

export function labelOf<T extends { value: string; title: string }>(options: T[], value: string | null): string {
  return options.find((o) => o.value === value)?.title ?? (value ?? "");
}
