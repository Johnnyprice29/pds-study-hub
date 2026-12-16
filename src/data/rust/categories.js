export const RUST_CATEGORIES = [
  {
    id: 'rust-primitives',
    label: 'Primitive & Sincronizzazione',
    shortLabel: 'Mutex / RwLock / CV',
    color: '#f97316',
    bg: 'rgba(249, 115, 22, 0.15)',
    description: 'Mutex, RwLock, Condvar, while vs if, notify_one vs notify_all, timeout con deadline.',
  },
  {
    id: 'rust-patterns',
    label: 'Archetipi 6pt & Drop',
    shortLabel: 'Archetipi 6pt',
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.15)',
    description: 'Pending + drop(guard), Barriere a generazioni, MpMcChannel, Worker Thread e Drop sicuro.',
  },
  {
    id: 'rust-2026',
    label: 'Temi 2026: Tratti, RAII & Atomiche',
    shortLabel: 'Temi 2026',
    color: '#eab308',
    bg: 'rgba(234, 179, 8, 0.15)',
    description: 'impl Trait senza lifetime, Clone manuale su generici, Option::take in Drop, AtomicU8, RateLimiter.',
  },
  {
    id: 'rust-theory',
    label: 'Teoria: Iteratori, Smart Pointer & Canali',
    shortLabel: 'Teoria & Smart Ptr',
    color: '#a855f7',
    bg: 'rgba(168, 85, 247, 0.15)',
    description: 'iter/iter_mut/into_iter, Rc/Weak/RefCell, sync_channel & backpressure, Tokio async.',
  },
];

export const RUST_EXAMS = [
  '08/09/2026',
  'Luglio 2026 (II)',
  'Giugno 2026 (I)',
  '2025',
  '2024',
  '2023',
  '2022',
];
