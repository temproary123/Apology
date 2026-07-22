export type Mood = "heavy" | "curious" | "hopeful" | "guarded";

export interface MoodOption {
  id: Mood;
  label: string;
  hint: string;
  glyph: string;
}

export const MOODS: MoodOption[] = [
  { id: "heavy",   label: "Heavy-hearted", hint: "It still stings.",         glyph: "◐" },
  { id: "curious", label: "Curious",        hint: "I'll hear you out.",       glyph: "✻" },
  { id: "hopeful", label: "Hopeful",        hint: "Show me something good.",  glyph: "❉" },
  { id: "guarded", label: "Guarded",        hint: "Prove it.",                glyph: "◇" },
];
