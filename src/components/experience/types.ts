export type Mood = "heavy" | "curious" | "hopeful" | "guarded";

export interface MoodOption {
  id: Mood;
  label: string;
  hint: string;
  glyph: string;
}

export const MOODS: MoodOption[] = [
  { id: "heavy",   label: "Angry", hint: "I am sorry!",         glyph: "◐" },
  { id: "curious", label: "Curious",        hint: "Continue to reveal",       glyph: "✻" },
  { id: "hopeful", label: "Dissappointed",        hint: "Maybe you like this!",  glyph: "❉" },
];
