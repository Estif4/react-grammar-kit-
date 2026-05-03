export type Suggestion = {
  id: string;
  message: string;
  offset: number;
  length: number;
  replacement: string;
  type: "grammar" | "spelling";
};