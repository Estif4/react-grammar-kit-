import React from "react";
import { Suggestion } from "../types";

export function renderHighlightedText(
  text: string,
  suggestions: Suggestion[],
  onClickSuggestion: (s: Suggestion) => void
) {
  if (!suggestions.length) return text;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  const sorted = [...suggestions].sort((a, b) => a.offset - b.offset);

  sorted.forEach((s, i) => {
    const before = text.slice(lastIndex, s.offset);
    const errorText = text.slice(s.offset, s.offset + s.length);

    // normal text
    if (before) parts.push(before);

    // highlighted error
    parts.push(
      <span
        key={i}
        onClick={() => onClickSuggestion(s)}
        style={{
          backgroundColor: "#ffe6e6",
          borderBottom: "2px wavy red",
          cursor: "pointer",
        }}
      >
        {errorText}
      </span>
    );

    lastIndex = s.offset + s.length;
  });

  parts.push(text.slice(lastIndex));

  return parts;
}