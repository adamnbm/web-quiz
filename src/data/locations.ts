// Static data for all investigation location scenes

import type { LocationScene } from '../types/location';

// Background images are imported here and referenced by key
import sceneGrass from '../assets/backgrounds/scene_grass.png';
import sceneGrasshopper from '../assets/backgrounds/scene_grasshopper.png';
import sceneFrog from '../assets/backgrounds/scene_frog.png';
import sceneSnake from '../assets/backgrounds/scene_snake.png';

export const LOCATION_SCENES: LocationScene[] = [
  {
    id: 'rumput',
    name: 'Area Rumput',
    subtitle: 'Investigasi kondisi vegetasi dasar',
    backgroundAsset: sceneGrass,
    accentColor: '#22c55e',
    clues: [
      {
        id: 'rumput-kering',
        emoji: '🍂',
        label: 'Rumput Kering',
        description: 'Hamparan rumput terlihat kering dan berwarna kecoklatan. Ini tidak seperti biasanya.',
        position: { top: '60%', left: '20%' },
        isFound: false,
      },
      {
        id: 'jejak-belalang',
        emoji: '👣',
        label: 'Jejak Belalang',
        description: 'Jejak-jejak kecil ditemukan di atas tanah kering. Tampaknya belalang ada di sini dalam jumlah banyak.',
        position: { top: '68%', left: '55%' },
        isFound: false,
      },
      {
        id: 'tanah-gundul',
        emoji: '🪨',
        label: 'Kondisi Tanah',
        description: 'Tanah tampak gundul dan keras. Tidak ada akar atau vegetasi yang tumbuh di sini lagi.',
        position: { top: '55%', left: '75%' },
        isFound: false,
      },
    ],
  },
  {
    id: 'belalang',
    name: 'Area Belalang',
    subtitle: 'Investigasi populasi serangga',
    backgroundAsset: sceneGrasshopper,
    accentColor: '#f59e0b',
    clues: [
      {
        id: 'kawanan-belalang',
        emoji: '🦗',
        label: 'Kawanan Belalang',
        description: 'Belalang ditemukan berkelompok besar di semak-semak. Jumlahnya jauh lebih banyak dari biasanya!',
        position: { top: '45%', left: '30%' },
        isFound: false,
      },
      {
        id: 'daun-habis',
        emoji: '🍃',
        label: 'Daun Dimakan',
        description: 'Sebagian besar daun di semak ini sudah habis dimakan. Ini menandakan belalang sangat banyak.',
        position: { top: '35%', left: '60%' },
        isFound: false,
      },
      {
        id: 'sarang-telur',
        emoji: '🥚',
        label: 'Sarang Telur Belalang',
        description: 'Sarang telur belalang ditemukan tersembunyi di balik batu. Populasi akan terus bertambah!',
        position: { top: '65%', left: '70%' },
        isFound: false,
      },
    ],
  },
  {
    id: 'katak',
    name: 'Habitat Katak',
    subtitle: 'Investigasi populasi amfibi',
    backgroundAsset: sceneFrog,
    accentColor: '#3b82f6',
    clues: [
      {
        id: 'kolam-sepi',
        emoji: '💧',
        label: 'Kolam Kosong',
        description: 'Kolam tampak sepi. Biasanya penuh dengan katak, tapi sekarang tidak ada satu pun yang terlihat.',
        position: { top: '50%', left: '40%' },
        isFound: false,
      },
      {
        id: 'jejak-manusia',
        emoji: '👣',
        label: 'Jejak Manusia',
        description: 'Jejak sepatu manusia ditemukan di lumpur dekat kolam. Ada yang masuk ke habitat ini belakangan ini.',
        position: { top: '70%', left: '25%' },
        isFound: false,
      },
      {
        id: 'perangkap',
        emoji: '⚙️',
        label: 'Perangkap Berburu',
        description: 'Sebuah perangkap kecil tersembunyi di antara reeds. Ini mungkin penyebab katak menghilang!',
        position: { top: '58%', left: '72%' },
        isFound: false,
      },
    ],
  },
  {
    id: 'ular',
    name: 'Habitat Ular',
    subtitle: 'Investigasi predator puncak',
    backgroundAsset: sceneSnake,
    accentColor: '#ef4444',
    clues: [
      {
        id: 'kulit-ular',
        emoji: '🐍',
        label: 'Kulit Ular',
        description: 'Ditemukan kulit ular yang ditinggalkan di atas batu. Ularnya sudah pergi, tapi ke mana?',
        position: { top: '55%', left: '20%' },
        isFound: false,
      },
      {
        id: 'sarang-kosong',
        emoji: '🪹',
        label: 'Sarang Kosong',
        description: 'Lubang di bawah akar pohon ini adalah sarang ular. Tapi sekarang kosong dan sudah lama ditinggalkan.',
        position: { top: '65%', left: '55%' },
        isFound: false,
      },
      {
        id: 'tanda-kelaparan',
        emoji: '🦴',
        label: 'Tanda Kekurangan Mangsa',
        description: 'Ditemukan tanda-tanda ular kekurangan makanan. Katak sebagai mangsa utama sudah sangat berkurang.',
        position: { top: '40%', left: '75%' },
        isFound: false,
      },
    ],
  },
];

export const getLocationById = (id: string): LocationScene | undefined =>
  LOCATION_SCENES.find(loc => loc.id === id);
