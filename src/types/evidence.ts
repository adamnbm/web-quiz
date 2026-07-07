// Evidence types for the Investigation Board

export type EvidenceStatus = 'unexamined' | 'examined';

export interface Evidence {
  id: string;
  emoji: string;
  name: string;
  shortDescription: string;
  observationNote: string;
  status: EvidenceStatus;
  // Position on the board (percentage based)
  boardPosition: {
    top: string;
    left: string;
  };
  // Pin color accent
  pinColor: string;
}

export const INITIAL_EVIDENCE: Evidence[] = [
  {
    id: 'rumput',
    emoji: '🌿',
    name: 'Rumput',
    shortDescription: 'Vegetasi dasar ekosistem hutan',
    observationNote: 'Rumput terlihat semakin sedikit dibanding biasanya.',
    status: 'unexamined',
    boardPosition: { top: '15%', left: '12%' },
    pinColor: '#22c55e',
  },
  {
    id: 'belalang',
    emoji: '🦗',
    name: 'Belalang',
    shortDescription: 'Serangga pemakan tumbuhan',
    observationNote: 'Jumlah belalang meningkat cukup banyak.',
    status: 'unexamined',
    boardPosition: { top: '12%', left: '62%' },
    pinColor: '#f59e0b',
  },
  {
    id: 'katak',
    emoji: '🐸',
    name: 'Katak',
    shortDescription: 'Pemangsa serangga di hutan',
    observationNote: 'Populasi katak menurun drastis.',
    status: 'unexamined',
    boardPosition: { top: '58%', left: '10%' },
    pinColor: '#3b82f6',
  },
  {
    id: 'ular',
    emoji: '🐍',
    name: 'Ular',
    shortDescription: 'Predator puncak rantai makanan lokal',
    observationNote: 'Beberapa ular sudah jarang ditemukan.',
    status: 'unexamined',
    boardPosition: { top: '55%', left: '62%' },
    pinColor: '#ef4444',
  },
];
