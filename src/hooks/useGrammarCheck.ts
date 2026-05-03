import { useState, useEffect } from "react";
import { checkGrammar } from "../core/grammarEngine";
import { applySuggestion } from "../core/applySuggestion";
import { Suggestion } from "../types";
import { renderHighlightedText } from "../core/renderHighlightedText";

export function useGrammarCheck(initialText: string = "") {
  const [text, setText] = useState(initialText);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!text) {
      setSuggestions([]);
      return;
    }

    const timeout = setTimeout(async () => {
      setLoading(true);

      try {
        const result = await checkGrammar(text);
        setSuggestions(result);
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    }, 600);

    return () => clearTimeout(timeout);
  }, [text]);


  const applyFix = (suggestion: Suggestion) => {
    const updated = applySuggestion(text, suggestion);
    setText(updated);
  };

  return {
    text,
    setText,
    suggestions,
    loading,
    applyFix,
    highlightedText: (onClick: (s: any) => void) =>
      renderHighlightedText(text, suggestions, onClick),
  };
}