// Types for investigation location scenes and clues

export interface Clue {
  id: string;
  emoji: string;
  label: string;
  description: string;
  // Position on screen as CSS percentage strings
  position: { top: string; left: string };
  isFound: boolean;
}

export interface LocationScene {
  id: string;          // matches Evidence.id (e.g. 'rumput')
  name: string;
  subtitle: string;
  backgroundAsset: string; // import path resolved at runtime
  accentColor: string;
  clues: Clue[];
}
