// File: assets/js/data/publications.js

const lumina = [
  'misono-hiyori',
  'momose-rinka',
  'takamine-luna',
  'azusa-mei',
  'hoshikawa-yuzuki'
];

export const publications = [
  {
    id: 'bloom-no01',
    title: 'BLOOM — New Chapter',
    type: '雑誌',
    date: '2026-11-20',
    publisher: 'BLOOM PRESS',
    cover: 'assets/images/publications/bloom-no01.jpg',
    talentIds: [
      ...lumina,
      'tsukishiro-rin',
      'himuro-akari',
      'asuka-kotori',
      'hasumi-shiori',
      'nanase-kotone',
      'asakura-sara',
      'yukishiro-suzu',
      'hojo-mari',
      'minase-coco',
      'refrain-kanon',
      'refrain-rei',
      'pastel-rin',
      'pastel-yui',
      'aoi-noa',
      'yuzuki-sana'
    ],
    purchaseUrl: null
  },
  {
    id: 'scene-rin',
    title: 'SCENE 2026 Autumn',
    type: '雑誌',
    date: '2026-10-15',
    publisher: '青灯出版',
    cover: 'assets/images/publications/scene-rin.jpg',
    talentIds: [
      'tsukishiro-rin'
    ],
    purchaseUrl: null
  },
  {
    id: 'voice-kotone',
    title: 'VOICE FRAME Vol.12',
    type: '雑誌',
    date: '2026-10-10',
    publisher: '音葉書房',
    cover: 'assets/images/publications/voice-kotone.jpg',
    talentIds: [
      'nanase-kotone'
    ],
    purchaseUrl: null
  },
  {
    id: 'play-mari',
    title: 'PLAY SESSION Vol.08',
    type: '雑誌',
    date: '2026-09-25',
    publisher: 'クロスライン出版',
    cover: 'assets/images/publications/play-mari.jpg',
    talentIds: [
      'hojo-mari'
    ],
    purchaseUrl: null
  },
  {
    id: 'lumina-light',
    title: 'LUMINA✦5 — OUR LIGHT',
    type: '写真集',
    date: '2026-09-18',
    publisher: 'BLOOM PRESS',
    cover: 'assets/images/publications/lumina-light.jpg',
    talentIds: lumina,
    purchaseUrl: null
  },
  {
    id: 'pastel-day',
    title: 'パステル — Daylight',
    type: '写真集',
    date: '2026-08-28',
    publisher: 'BLOOM PRESS',
    cover: 'assets/images/publications/pastel-day.jpg',
    talentIds: [
      'pastel-rin',
      'pastel-yui'
    ],
    purchaseUrl: null
  },
  {
    id: 'refrain-echo',
    title: 'リフレイン — Echo',
    type: '写真集',
    date: '2026-08-21',
    publisher: 'BLOOM PRESS',
    cover: 'assets/images/publications/refrain-echo.jpg',
    talentIds: [
      'refrain-kanon',
      'refrain-rei'
    ],
    purchaseUrl: null
  },
  {
    id: 'noa-between',
    title: '葵井のあ写真集 BETWEEN',
    type: '写真集',
    date: '2026-07-17',
    publisher: 'BLOOM PRESS',
    cover: 'assets/images/publications/noa-between.jpg',
    talentIds: [
      'aoi-noa'
    ],
    purchaseUrl: null
  },
  {
    id: 'sana-morning',
    title: '柚木さな写真集 朝の輪郭',
    type: '写真集',
    date: '2026-06-19',
    publisher: 'BLOOM PRESS',
    cover: 'assets/images/publications/sana-morning.jpg',
    talentIds: [
      'yuzuki-sana'
    ],
    purchaseUrl: null
  }
];