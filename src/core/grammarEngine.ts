import { Suggestion } from "../types";

export async function checkGrammar(text: string): Promise<Suggestion[]> {
  if (!text) return [];

  const response = await fetch("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      text,
      language: "en-US",
    }),
  });

  const data = await response.json();

  return data.matches.map((match: any, index: number) => ({
    id: String(index),
    message: match.message,
    offset: match.offset,
    length: match.length,
    replacement: match.replacements?.[0]?.value || "",
    type: match.rule?.category?.id === "TYPOS" ? "spelling" : "grammar",
  }));
}