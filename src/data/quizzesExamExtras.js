// Macro-domande aggiunte per garantire copertura 5/5 (15 punti esatti) in TUTTI gli 11 appelli
// nella modalità Simulazione Esame Ufficiale.
export const QUIZZES_EXAM_EXTRAS = [
  {
    id: 'ex-2026-01-16-1',
    category: 'paging-vm',
    exam: '16/01/2026',
    questionRef: 'Domanda 1A–1B',
    type: 'calc',
    question:
      'Paginazione gerarchica: VA = 48 bit, Pagina = 8 KB (2^13 B), PTE = 8 B, RAM = 32 GB, t_RAM = 100 ns, t_TLB trascurabile. (A) Calcolare offset, VPN, entry/tabella, bit coperti con 2 e 3 livelli e minimo numero di livelli. (B) Calcolare l’hit ratio minimo h_min della TLB per avere EAT ≤ 120 ns.',
    answer: '(A) Offset = 13 bit, VPN = 35 bit, 1024 entry (10 bit/liv), 2/3 liv = 20/30 bit → minimo 4 livelli; (B) h_min = 95% (97.5% se t_TLB = 10 ns)',
    justification:
      'A) 8 KB = 2^13 → 13 bit offset; VPN = 48 - 13 = 35 bit. Entry/tab = 8192 / 8 = 1024 = 2^10 (10 bit/livello). 2 livelli = 20 bit, 3 livelli = 30 bit → ceil(35 / 10) = 4 livelli minimi.\nB) Con t_TLB = 0: T_hit = 100 ns, T_miss = (4 + 1) × 100 = 500 ns. Impongo 100h + 500(1 - h) ≤ 120 → 500 - 400h ≤ 120 → 400h ≥ 380 → h ≥ 0.95 (95%).',
    duplicateNote: 'Struttura gemella di 15/06/2026 Q1.',
  },
  {
    id: 'ex-2025-07-03-2',
    category: 'filesystem',
    exam: '03/07/2025',
    questionRef: 'Domanda 2A–2C',
    type: 'calc',
    question:
      'File system Unix Inode (12 diretti, 1 singolo, 1 doppio, 1 triplo; blocchi 4 KB, ptr 4 B) con 1024 file (media 240 KB, min 32 KB, max 400 KB). (A) Intervallo min–max dei blocchi dati totali. (B) Intervallo min–max dei file che usano single indirect. (C) Per un singolo file da 70.481 KB: calcolare blocchi dati e blocchi indice totali.',
    answer: '(A) 61.440 – 61.952 (o 62.464); (B) min 1 (almeno il max 400 KB > 48 KB), max 1023/1024; (C) 17.621 dati, 19 blocchi indice',
    justification:
      'A) Min (zero framm.): (1024 × 240 KB) / 4 KB = 61.440 blocchi. Max: con 0.5 blocchi/file medi = +512 → 61.952 (limite estremo +1/file = 62.464).\nB) Diretti coprono fino a 48 KB; il file max è 400 KB (nessuno usa double indirect). Max: quasi tutti > 48 KB (~1023–1024); Min: almeno 1 (chiave prof) perché la media è 240 KB > 48 KB.\nC) File 70.481 KB: ceil(70481 / 4) = 17.621 blocchi dati; tolti 12 diretti e 1024 del singolo (1 indice) restano 16.585 nel doppio → 1 L1 + ceil(16585 / 1024) = 17 L2 → 1 + 1 + 17 = 19 blocchi indice.',
  },
  {
    id: 'ex-2025-01-13-4',
    category: 'os161-sync',
    exam: '13/01/2025',
    questionRef: 'Domanda 4',
    type: 'boolean',
    question:
      'Aggiunti `defoption project` e `optfile project syscall/project.c` in `conf.kern`, si crea `kern/conf/PROJECT` copiando `DUMBVM` SENZA aggiungere `options project`. Eseguendo `./config PROJECT`, `bmake depend` e `bmake`, il file `syscall/project.c` viene comunque compilato?',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Senza la riga `options project` dentro `kern/conf/PROJECT`, `opt-project.h` viene comunque generato ma con `#define OPT_PROJECT 0`, e i file dichiarati con `optfile project ...` NON vengono inclusi nella compilazione! (Al contrario del 16/01/2026 dove `options project` era presente.)',
  },
  {
    id: 'ex-2024-09-02-4',
    category: 'os161-vm',
    exam: '02/09/2024',
    questionRef: 'Domanda 4',
    type: 'calc',
    question:
      'OS161 con 8 MB RAM (`dumbvm`, stack 18 pagine = 0x12000). Dati: `pbase1=0x200000, vbase1=0x3000 (3 pag), pbase2=0x300000, vbase2=0x7000 (4 pag), stackpbase=0x400000`. Convertire in indirizzi fisici: (1) `0x8110`, (2) `0x6500`, (3) `0x7FFFE010`, (4) `0x805000B0`.',
    answer: '(1) 0x301110; (2) invalido (0); (3) 0x410010; (4) 0x5000B0',
    justification:
      'Seg 1 = [0x3000, 0x6000), Seg 2 = [0x7000, 0xB000), Stack = [0x7FFEE000, 0x80000000).\n• `0x8110` ∈ Seg 2: (0x8110 - 0x7000) + 0x300000 = 0x301110.\n• `0x6500`: cade nel buco tra 0x6000 e 0x7000 → invalido.\n• `0x7FFFE010` ∈ Stack: (0x7FFFE010 - 0x7FFEE000) + 0x400000 = 0x10010 + 0x400000 = 0x410010.\n• `0x805000B0` ∈ kseg0: 0x805000B0 - 0x80000000 = 0x5000B0 (< 8 MB, valido).',
  },
  {
    id: 'ex-2024-06-25-5',
    category: 'os161-sync',
    exam: '25/06/2024',
    questionRef: 'Domanda 5',
    type: 'mcq',
    question:
      'In OS161, quali delle seguenti implementazioni di `struct lock` sono valide?',
    options: [
      'Con `wchan` + `spinlock` + puntatore owner (`lk_holder`), oppure con semaforo binario + gestione esplicita dell’ownership',
      'Con un solo semaforo binario senza nient’altro',
      'Con una sola condition variable (`cv`) senza lock né semaforo',
      'Chiamando direttamente `spinlock_data_testandset` dentro `lock_acquire`',
    ],
    answer: 'Con `wchan` + `spinlock` + puntatore owner (`lk_holder`), oppure con semaforo binario + gestione esplicita dell’ownership',
    justification:
      'Un `lock` in OS161 richiede mutua esclusione + ownership (`lk_holder`). Un semaforo binario da solo NON ha ownership; una CV presuppone già un lock; `spinlock_data_testandset` è una primitiva troppo di basso livello (usata solo dentro `spinlock_acquire`).',
  },
  {
    id: 'ex-2024-01-22-2',
    category: 'storage-raid-io',
    exam: '22/01/2024',
    questionRef: 'Domanda 2',
    type: 'calc',
    question:
      'Definire RAID 1 (mirroring), MTTF, MTTR e MTTDL. Poi calcolare l’MTTDL di un sistema con 4 dischi in RAID 1 (2 coppie mirrorate) aventi MTTF = 50.000 ore e MTTR = 10 ore.',
    answer: 'MTTDL = 6.25 × 10^7 ore (62.500.000 ore)',
    justification:
      'In RAID 1 (2 coppie mirrorate = 4 dischi), il 1° guasto avviene in media dopo MTTF / 4; la perdita dati avviene solo se durante le 10 ore di rebuild (MTTR) si rompe anche l’unico disco gemello (probabilità MTTR / MTTF).\nFormula: MTTDL = MTTF² / (4 × MTTR) = 50.000² / (4 × 10) = 2.5 × 10^9 / 40 = 6.25 × 10^7 ore.',
  },
  {
    id: 'ex-2023-09-04-1',
    category: 'paging-vm',
    exam: '04/09/2023',
    questionRef: 'Domanda 1',
    type: 'calc',
    question:
      'Matrice row-major `M[64][32]` con `sizeof(data_t) = 1024 B`, indirizzo base `0x5820C800`, pagine da 2 KB (`0x800`), politica Working Set con Δ = 10. Ciclo `k=0..3, i=0..63, j=k..31 (j+=4)`. Calcolare: (A) pagine di M, (B) riferimenti, (C) Page Fault, (D) linearizzazione `V[k]` e nuovi PF.',
    answer: '(A) 1024 pagine (allineata!); (B) 2048 scritture; (C) 2048 PF; (D) V[k].diag = (k/32) - (k%32) → 1024 PF',
    justification:
      'A) 0x5820C800 termina con `800` → è perfettamente allineato a 2 KB (`0x800`)! 64 × 32 × 1024 / 2048 = 1024 pagine esatte (2 elementi/pagina).\nB) 4 × 64 × 8 = 2048 scritture.\nC) Saltando di j += 4 (2 pagine alla volta), per ogni k si toccano 256 pagine distinte (≫ Δ = 10), quindi al giro dopo sono tutte uscite dal WS → 2048 PF.\nD) Linearizzando `V[k]`, si riempiono entrambi gli elementi di ogni pagina consecutivamente → 1024 PF (dimezzati).',
  },
  {
    id: 'ex-2023-09-04-3',
    category: 'filesystem',
    exam: '04/09/2023',
    questionRef: 'Domanda 3',
    type: 'mcq',
    question:
      'Eseguendo direttamente su file un algoritmo di Sorting O(N log N) e una Stampa tramite Indice Ordinato O(N), quali sono le complessità asintotiche rispettivamente su Contigua/Inode vs Linked List/FAT?',
    options: [
      'Contigua & Inode: O(N log N) e O(N) — Linked List & FAT: O(N² log N) e O(N²)',
      'Tutte e quattro danno O(N log N) e O(N)',
      'Contigua: O(N log N); Inode, FAT e Linked List: O(N² log N)',
      'FAT dà O(N log N) perché è in RAM, solo Linked List dà O(N² log N)',
    ],
    answer: 'Contigua & Inode: O(N log N) e O(N) — Linked List & FAT: O(N² log N) e O(N²)',
    justification:
      'Complessità totale = passi algoritmo × costo accesso casuale. Contigua e Inode hanno accesso casuale O(1); Linked List e FAT hanno accesso casuale O(N) (FAT è molto più veloce come costante perché sta in RAM, ma asintoticamente resta O(N)!).',
  },
];
