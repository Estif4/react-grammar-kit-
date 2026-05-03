import { Suggestion } from "../types";

export function applySuggestion(
  text: string,
  suggestion: Suggestion
): string {
  const before = text.slice(0, suggestion.offset);
  const after = text.slice(suggestion.offset + suggestion.length);

  return before + suggestion.replacement + after;
}