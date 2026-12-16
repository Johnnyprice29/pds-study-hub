export const QUIZZES_PAGING_VM = [
  // --- 03/07/2026 ---
  {
    id: 'pv-2026-07-03-1a',
    category: 'paging-vm',
    exam: '03/07/2026',
    questionRef: 'Domanda 1A',
    type: 'calc',
    question:
      'Sistema con indirizzamento al byte, indirizzi a 16 bit, pagine da 1 KB (1024 B) e indirizzo massimo utilizzabile 0x6B02. Calcolare il numero di pagine dello spazio di indirizzamento e la frammentazione interna nell’ultima pagina.',
    answer: '27 pagine; frammentazione interna = 253 Byte',
    justification:
      'Con pagina da 1 KB = 2^10 B, l’indirizzo a 16 bit si divide in 6 bit di pagina (p) + 10 bit di offset (d). 0x6B02 in binario è `0110 10 | 11 0000 0010`: indice massimo di pagina = 011010₂ = 26 → le pagine vanno da 0 a 26, quindi 27 pagine. L’offset dell’ultimo byte usato è 11 0000 0010₂ = 770 (771 byte occupati contando l’offset 0). Frammentazione interna = 1024 - 771 = 253 B.',
  },
  {
    id: 'pv-2026-07-03-1b',
    category: 'paging-vm',
    exam: '03/07/2026',
    questionRef: 'Domanda 1B',
    type: 'calc',
    question:
      'Data la sequenza a 16 bit (pagine da 1 KB): `R 2FF5, R 2E64, W 2CD3, W 2E7E, R 28C8, W 1CD1, R 1D4E, R 2965, W 0AA0, R 3ABA, W 0BE6, R 3B80, R 0A94, R 13B8`, ricavare la stringa di pagina e simulare PFF (Page Fault Frequency) con soglia C = 2.',
    answer: 'Stringa: B, B, B, B, A, 7, 7, A, 2, E, 2, E, 2, 4 → 6 Page Fault, 3 attivazioni X (t=4, 8, 13)',
    justification:
      'Con 1 KB su 16 bit: p = 4 × (1ª cifra hex) + floor(2ª cifra hex / 4). Quindi 2FF5→B, 28C8→A, 1CD1→7, 0AA0→2, 3ABA→E, 13B8→4. In PFF con C = 2, su un Page Fault al tempo t si controlla Δt = t - t_PF_prec: se Δt > 2 (≥ 3) si attiva l’espulsione (X) rimuovendo tutte le pagine con R = 0 e azzerando a 0 quelle con R = 1. I 6 PF avvengono a t = 0(B), 4(A, X), 5(7), 8(2, X espelle B), 9(E), 13(4, X espelle A e 7).',
  },

  // --- 15/06/2026 ---
  {
    id: 'pv-2026-06-15-1ab',
    category: 'paging-vm',
    exam: '15/06/2026',
    questionRef: 'Domanda 1A–1B',
    type: 'calc',
    question:
      'RAM = 256 GB, spazio virtuale = 48 bit, pagina = 4 KB, PTE = 8 B (1 tabella = 1 pagina). Calcolare: bit di offset, bit di VPN, entry per tabella, bit coperti con 2/3/4 livelli e numero minimo di livelli.',
    answer: 'Offset = 12 bit, VPN = 36 bit, 512 entry/tab (9 bit/liv), 2/3/4 liv = 18/27/36 bit → minimo 4 livelli',
    justification:
      '4 KB = 2^12 B → 12 bit di offset; VPN = 48 - 12 = 36 bit. Entry per tabella = 4096 / 8 = 512 = 2^9 (9 bit/livello). Con 2 livelli: 18 bit; con 3 livelli: 27 bit; con 4 livelli: 36 bit → ceil(36 / 9) = 4 livelli minimi.',
    duplicateNote: 'Stessa struttura di 16/01/2026 Q1A (con pagina 8 KB → offset 13, VPN 35, 1024 entry = 10 bit/liv, 4 livelli).',
  },
  {
    id: 'pv-2026-06-15-1c',
    category: 'paging-vm',
    exam: '15/06/2026',
    questionRef: 'Domanda 1C',
    type: 'calc',
    question:
      'Nella Page Table a 4 livelli precedente (512 entry/tab, 4 KB/tab), un processo ha 3 regioni in 3 slot L1 distinti: Testo = 100 pagine, Dati+Heap = 4000 pagine, Stack = 64 pagine. Quante pagine totali di Page Table servono e quanta RAM occupano?',
    answer: '17 tabelle = 68 KB di RAM fisica',
    justification:
      'L1 (radice): 1 tabella condivisa. Poiché le 3 regioni occupano 3 slot L1 distinti e ciascuna ha ≤ 512² pagine: L2 = 1 + 1 + 1 = 3 tabelle; L3 = 1 + 1 + 1 = 3 tabelle; L4 (foglie da 512 entry) = ceil(100/512) + ceil(4000/512) + ceil(64/512) = 1 + 8 + 1 = 10 tabelle. Totale = 1 + 3 + 3 + 10 = 17 tabelle × 4 KB = 68 KB.',
  },
  {
    id: 'pv-2026-06-15-1de',
    category: 'paging-vm',
    exam: '15/06/2026',
    questionRef: 'Domanda 1D–1E',
    type: 'calc',
    question:
      'Con TLB = 1024 entry, pagina = 4 KB, 4 livelli PT, t_RAM = 100 ns, t_TLB = 10 ns: (D) Calcolare TLB Reach e frazione coperta di Dati+Heap (4000 pag). (E) Calcolare EAT con h = 98%; poi, con una page-walk cache che evita i primi 3 livelli, calcolare h_min per EAT ≤ 150 ns.',
    answer: 'TLB Reach = 4 MB (25.6%); EAT(98%) = 118 ns; con page-walk cache h_min = 60%',
    justification:
      'TLB Reach = 1024 × 4 KB = 4 MB; frazione = 1024 / 4000 = 25.6%. T_hit = 10 + 100 = 110 ns; T_miss = 10 + (4 + 1)×100 = 510 ns. EAT(98%) = 0.98×110 + 0.02×510 = 118 ns. Con page-walk cache: T_miss = 10 + 100(L4) + 100(dato) = 210 ns. Impongo 110h + 210(1 - h) ≤ 150 → 210 - 100h ≤ 150 → h ≥ 0.60 (60%).',
    duplicateNote: 'Simile a 16/01/2026 Q1B (senza page-walk cache, t_TLB ≈ 0, EAT ≤ 120 ns → h ≥ 95%).',
  },

  // --- 01/09/2025 ---
  {
    id: 'pv-2025-09-01-1a1',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1A.1',
    type: 'boolean',
    question: 'Una Inverted Page Table (IPT) riduce lo spazio di indirizzamento virtuale dei processi.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'L’IPT cambia solo la struttura dati con cui il sistema operativo memorizza la traduzione dei frame fisici; lo spazio virtuale dei processi dipende dall’architettura e dai bit di VPN, non dal tipo di page table.',
  },
  {
    id: 'pv-2025-09-01-1a2',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1A.2',
    type: 'boolean',
    question: 'Se lo spazio di indirizzamento di un processo è metà della RAM, la Page Table del processo ha generalmente dimensione inferiore rispetto all’IPT.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification:
      'Con 1 processo il cui spazio virtuale è metà della RAM, la sua PT ha metà delle entry rispetto ai frame totali dell’IPT (inoltre le entry della PT sono più piccole perché non devono memorizzare PID + VPN).',
  },
  {
    id: 'pv-2025-09-01-1a3',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1A.3',
    type: 'boolean',
    question: 'Se lo spazio di indirizzamento di un processo è uguale alla RAM (esclusa la RAM kernel), la PT del processo e l’IPT possono avere lo stesso numero di entry.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification:
      'Entrambe hanno esattamente RAM_utente / S_pag entry: una per ogni pagina virtuale nella PT e una per ogni frame utente nell’IPT.',
  },
  {
    id: 'pv-2025-09-01-1a4',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1A.4',
    type: 'boolean',
    question: 'Con più processi (ciascuno con la propria PT), l’IPT è migliore in memoria perché gli spazi di indirizzamento di ciascun processo sono grandi almeno quanto la RAM.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'L’IPT fa risparmiare memoria ANCHE se ogni singolo processo è più piccolo della RAM, purché la SOMMA delle PT di tutti i processi attivi superi la dimensione dell’unica IPT globale.',
  },
  {
    id: 'pv-2025-09-01-1a5',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1A.5',
    type: 'boolean',
    question: 'Quando l’IPT è combinata con una tabella hash, la dimensione raddoppia perché il contenuto dell’IPT viene replicato nella hash table.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Il contenuto dell’IPT non viene replicato: la hash table contiene solo le teste (indici/puntatori) delle catene di collisione verso le entry già allocate nell’IPT.',
  },
  {
    id: 'pv-2025-09-01-1a6',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1A.6',
    type: 'boolean',
    question: 'La tabella hash abbinata all’IPT migliora il tempo di ricerca perché il numero di pagina è direttamente l’indice nell’array della hash.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'L’indice nella hash table NON è direttamente il numero di pagina p, ma il risultato della funzione di hash h(PID, p).',
  },
  {
    id: 'pv-2025-09-01-1b',
    category: 'paging-vm',
    exam: '01/09/2025',
    questionRef: 'Domanda 1B',
    type: 'calc',
    question:
      'Processo P1 con VA = 72 GB, RAM = 32 GB (8 GB statici al kernel non mappati nell’IPT), pagine = 4 KB. Sistema espandibile fino a 256 GB di RAM e 4 TB di VA. PID = 12 bit, flag = 6 bit, entry potenza di 2. Calcolare entry PT, entry IPT, bit frame, bit pagina, dimensione entry IPT e rapporto |PT|/|IPT|.',
    answer: 'PT = 18M entry (4 B), IPT = 6M entry (8 B), PFN = 26 bit, VPN = 30 bit, |PT|/|IPT| = 1.5',
    justification:
      'Entry PT = 72 GB / 4 KB = 18M; Entry IPT = (32 - 8) GB / 4 KB = 6M. Bit PFN (max 256 GB = 2^38 B) = 38 - 12 = 26 bit; Bit VPN (max 4 TB = 2^42 B) = 42 - 12 = 30 bit. Entry IPT = 12 + 30 + 6 = 48 bit → 64 bit (8 B). Entry PT = 26 + 6 = 32 bit (4 B). Rapporto = (18M × 4 B) / (6M × 8 B) = 72 MB / 48 MB = 1.5.',
    duplicateNote: 'Gemella di 13/01/2025 Q1A–1B (VA=48 GB, RAM=16 GB con 4 GB kernel → |PT|=48 MB, |IPT|=24 MB).',
  },

  // --- 03/07/2025 ---
  {
    id: 'pv-2025-07-03-1',
    category: 'paging-vm',
    exam: '03/07/2025',
    questionRef: 'Domanda 1',
    type: 'calc',
    question:
      'Matrice row-major M[64][32] con sizeof(data_t) = 512 B, indirizzo iniziale 0x3870A400, pagine = 2 KB (2048 B), LRU. Il codice esegue k=0..3, i=0..63, j=k..31 (j+=4): M[i][j].num = i*j. Calcolare: (A) pagine di M, (B) riferimenti dati, (C) Page Fault, (D) linearizzazione V[k] ottimizzata.',
    code: 'for (k=0; k<4; k++)\n  for (i=0; i<64; i++)\n    for (j=k; j<32; j+=4)\n      M[i][j].num = i*j;',
    answer: '(A) 513 pag (disallineata!); (B) 2048 scritture; (C) 2048 PF; (D) V[k].num = (k/32)*(k%32) → 512/513 PF',
    justification:
      'Dimensione M = 64 × 32 × 512 B = 1 MB → 512 pagine se allineata. Ma 0x3870A400 finisce in 0x400 (metà di 0x800 = 2 KB!), quindi occupa mezza prima pagina + 511 piene + mezza ultima = 513 pagine! Riferimenti = 4 × 64 × 8 = 2048. Ogni pagina contiene 2048 / 512 = 4 elementi; saltando di j += 4 ogni accesso tocca una pagina diversa → 2048 PF. Linearizzando V[k].num = (k/(N/2))*(k%(N/2)), ogni pagina è caricata 1 sola volta → 512 (o 513) PF.',
    duplicateNote: 'Stesso schema di 04/09/2023 Q1 (M[64][32], sizeof=1024 B, base 0x5820C800 allineata → 1024 pagine, 2048 PF → linearizzata 1024 PF).',
  },

  // --- 13/01/2025 ---
  {
    id: 'pv-2025-01-13-1a',
    category: 'paging-vm',
    exam: '13/01/2025',
    questionRef: 'Domanda 1 (V/F extra)',
    type: 'boolean',
    question: 'Con una Inverted Page Table (IPT) si risparmia SEMPRE memoria rispetto alle Page Table standard.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Se nel sistema ci sono pochi processi con spazi di indirizzamento virtuali molto piccoli rispetto alla RAM fisica, la somma delle loro PT standard è più piccola dell’unica IPT dimensionata sull’intera RAM.',
  },
  {
    id: 'pv-2025-01-13-1b',
    category: 'paging-vm',
    exam: '13/01/2025',
    questionRef: 'Domanda 1 (V/F extra)',
    type: 'boolean',
    question: 'La chiave di ricerca all’interno di una Inverted Page Table (IPT) è la coppia (pid, numero_di_frame).',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'La chiave di ricerca è (pid, numero_di_pagina_virtuale)! L’indice della riga trovata nell’IPT rappresenta già il numero di frame fisico.',
  },
  {
    id: 'pv-2025-01-13-3a',
    category: 'paging-vm',
    exam: '13/01/2025',
    questionRef: 'Domanda 3A',
    type: 'mcq',
    question: 'Dynamic Loading vs Dynamic Linking: si può fare dynamic loading senza dynamic linking? E il dynamic linking richiede dynamic loading?',
    options: [
      'SÌ alla prima, NO alla seconda (sono indipendenti)',
      'SÌ a entrambe',
      'NO alla prima, SÌ alla seconda',
      'NO a entrambe',
    ],
    answer: 'SÌ alla prima, NO alla seconda (sono indipendenti)',
    justification:
      'Sono concetti ortogonali: il dynamic loading carica una routine in RAM solo quando viene invocata (anche se linkata staticamente), mentre il dynamic linking rinvia a runtime il collegamento con librerie condivise (.so/.dll).',
  },
  {
    id: 'pv-2025-01-13-3c',
    category: 'paging-vm',
    exam: '13/01/2025',
    questionRef: 'Domanda 3C',
    type: 'boolean',
    question: 'Il bit Valid contenuto in una entry della TLB è semplicemente una copia identica del bit Valid della corrispondente entry della Page Table.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Nella TLB, Valid = 0 indica solo che quello slot della cache TLB è vuoto/inutilizzato (es. dopo un flush). Nella Page Table, Valid = 0 indica invece che la pagina virtuale non è presente in RAM (genera Page Fault).',
  },

  // --- 02/09/2024 ---
  {
    id: 'pv-2024-09-02-1b',
    category: 'paging-vm',
    exam: '02/09/2024',
    questionRef: 'Domanda 1.2',
    type: 'boolean',
    question: 'Con politica di sostituzione locale (local replacement), un processo con altissimo tasso di page fault riduce la quantità di RAM fisica disponibile agli altri processi.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Con local replacement ogni processo può scegliere le pagine vittime solo tra i propri frame assegnati, quindi non ruba RAM fisica agli altri processi (anche se può rallentarli saturando il disco di swap).',
  },
  {
    id: 'pv-2024-09-02-1c',
    category: 'paging-vm',
    exam: '02/09/2024',
    questionRef: 'Domanda 1.3',
    type: 'boolean',
    question: 'Con grado di multiprogrammazione fisso, può verificarsi thrashing anche se la somma dei working set è inferiore alla RAM disponibile, ma l’algoritmo di rimpiazzamento non è ottimizzato?',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification:
      'Se l’algoritmo sceglie male le vittime espellendo continuamente pagine necessarie poco dopo, il sistema trascorre più tempo in I/O di paginazione che in elaborazione (thrashing), anche se la RAM teoricamente sarebbe bastata.',
  },
  {
    id: 'pv-2024-09-02-1d',
    category: 'paging-vm',
    exam: '02/09/2024',
    questionRef: 'Domanda 1.4',
    type: 'calc',
    question:
      'Sistema 64-bit con VA = 2^48 B, pagina = 4 KB, RAM = 16 GB. Calcolare bit PFN, numero di entry nell’IPT e tradurre l’indirizzo virtuale 0x00007FFFFFFFF000 sapendo che è mappato sul frame 1024 (0x400).',
    answer: 'PFN = 22 bit; Entry IPT = 2^22 (4.194.304); Indirizzo fisico = 0x00000400000 (4 MB)',
    justification:
      'Frame fisici = 2^34 / 2^12 = 2^22 → 22 bit di PFN e 2^22 entry nell’IPT. L’offset di 0x00007FFFFFFFF000 sono gli ultimi 12 bit (3 cifre hex) = 0x000. Indirizzo fisico = (0x400 << 12) | 0x000 = 0x00000400000.',
  },

  // --- 11/07/2024 ---
  {
    id: 'pv-2024-07-11-1a',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.1',
    type: 'boolean',
    question: 'Una Page Table può adattare dinamicamente la propria dimensione al numero di pagine effettivamente utilizzate dal processo.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification:
      'Con paginazione gerarchica multi-livello (o Hashed PT), le sottotabelle vengono allocate solo per le regioni virtuali realmente usate dal processo.',
  },
  {
    id: 'pv-2024-07-11-1b',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.2',
    type: 'boolean',
    question: 'Assegnare a un processo un numero di frame superiore al suo Working Set (per un dato Δ) riduce sempre i page fault a zero.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Esistono sempre i page fault obbligatori iniziali (cold-start / compulsory fault) e quelli dovuti ai cambi di località/fase del programma.',
  },
  {
    id: 'pv-2024-07-11-1c',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.3',
    type: 'boolean',
    question: 'Due indirizzi virtuali diversi possono puntare allo stesso indirizzo fisico.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification:
      'È il meccanismo alla base della memoria condivisa (shared memory), delle librerie dinamiche condivise tra processi e dell’aliasing.',
  },
  {
    id: 'pv-2024-07-11-1d',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.4',
    type: 'boolean',
    question: 'Pagine di dimensione maggiore migliorano l’efficienza della TLB nonostante aumentino la frammentazione interna.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification:
      'Aumenta il TLB Reach (= N_entry × S_pag), quindi una singola TLB riesce a coprire una frazione molto più ampia della memoria del processo riducendo i TLB miss.',
  },
  {
    id: 'pv-2024-07-11-1e',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.5',
    type: 'boolean',
    question: 'La presenza di una TLB garantisce sempre un tempo di accesso medio inferiore rispetto a un sistema privo di TLB.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Se l’hit ratio è bassissimo (quasi tutti TLB miss), il tempo di lookup fallito nella TLB si somma agli accessi in RAM rendendo l’EAT peggiore rispetto all’assenza di TLB.',
  },
  {
    id: 'pv-2024-07-11-1f',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.6',
    type: 'boolean',
    question: 'L’algoritmo LRU garantisce sempre il minor numero possibile di page fault.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Solo l’algoritmo teorico OPT (che conosce il futuro) garantisce il minimo numero di page fault. LRU si basa sul passato e su accessi ciclici leggermente più grandi dei frame disponibili genera fault a ogni accesso.',
  },
  {
    id: 'pv-2024-07-11-1g',
    category: 'paging-vm',
    exam: '11/07/2024',
    questionRef: 'Domanda 1.7',
    type: 'calc',
    question:
      'Simulare LRU con 3 frame e pagine da 8 KB (0x2000) sulla sequenza: `R 1F40, W 3E20, R 5D18, W 7C9E, R 2AF3, W 6B2C, R 13B2, W 24AB, R 54BC, W 12AF`. Quanti Page Fault si verificano?',
    answer: 'Stringa: 0, 1, 2, 3, 1, 3, 0, 1, 2, 0 → 6 Page Fault',
    justification:
      'Con pagine da 0x2000 (8 KB), il numero di pagina è floor(1ª cifra hex / 2): 0, 1, 2, 3, 1, 3, 0, 1, 2, 0. Simulazione LRU (3 frame): 0(PF [0]), 1(PF [1,0]), 2(PF [2,1,0]), 3(PF esce 0 → [3,2,1]), 1(Hit [1,3,2]), 3(Hit [3,1,2]), 0(PF esce 2 → [0,3,1]), 1(Hit [1,0,3]), 2(PF esce 3 → [2,1,0]), 0(Hit). Totale = 6 Page Fault.',
  },

  // --- 25/06/2024 ---
  {
    id: 'pv-2024-06-25-1a',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 1A',
    type: 'boolean',
    question: 'La politica Working Set è una politica di allocazione a dimensione fissa.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Il numero di frame nel resident set varia dinamicamente in base al numero di pagine distinte referenziate nella finestra temporale Δ.',
  },
  {
    id: 'pv-2024-06-25-1c',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 1C',
    type: 'calc',
    question:
      'Dato uno stack LRU di 5 frame e la stringa `4, 6, 4, 1, 7, 8, 2, 2, 3 (T1), 4, 2 (T2)`, indicare il contenuto dello stack (cima a sinistra) agli istanti T1 e T2.',
    answer: 'A T1: [3, 2, 8, 7, 1];  A T2: [2, 4, 3, 8, 7]',
    justification:
      'Lo stack LRU mantiene in cima (a sinistra) le 5 pagine distinte referenziate più di recente. Al tempo T1 (dopo 3): 3, 2, 8, 7, 1 (la pagina 4 e la 6 sono uscite). Dopo 4 e 2 (T2): entra 4 (esce 1) → [4, 3, 2, 8, 7], poi 2 risale in cima → [2, 4, 3, 8, 7].',
  },
  {
    id: 'pv-2024-06-25-1d',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 1D',
    type: 'calc',
    question:
      'Confronto pesato tra due algoritmi A1 e A2 su due stringhe w1, w2 di pari lunghezza (probabilità p2 = 2·p1). In A1: F1 = F2 = 5000. In A2: F1 + F2 = 10000 e la frequenza di PF di A1 è del 20% peggiore di A2. Trovare F1 e F2 di A2.',
    answer: 'F1 = 7500, F2 = 2500',
    justification:
      'Imponendo F(A1) / F(A2) = 1.2: p1·(5000 + 2×5000) / [p1·(x + 2y)] = 1.2 → 15000 / (x + 2y) = 1.2 → x + 2y = 12500. Sottraendo x + y = 10000 si ottiene y = F2 = 2500 e x = F1 = 7500.',
  },
  {
    id: 'pv-2024-06-25-3a',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 3A',
    type: 'boolean',
    question: 'Il TLB reach diminuisce se aumenta la dimensione della pagina.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'TLB Reach = N_entry_TLB × S_pag: se S_pag aumenta, il TLB Reach aumenta proporzionalmente.',
  },
  {
    id: 'pv-2024-06-25-3b',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 3B',
    type: 'boolean',
    question: 'In un sistema paginato, la frammentazione aumenta con pagine più grandi perché servono partizioni contigue più grandi.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'È vero che aumenta la frammentazione interna, ma la motivazione è FALSA: la paginazione non utilizza partizioni fisiche contigue.',
  },
  {
    id: 'pv-2024-06-25-3c',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 3C',
    type: 'boolean',
    question: 'Il prepaging è conveniente solo se la probabilità di utilizzare le pagine precaricate supera l’80%.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Non esiste alcuna soglia fissa dell’80%: la convenienza dipende dal rapporto tra il costo di precaricamento in blocco e il costo di gestire un singolo page fault.',
  },
  {
    id: 'pv-2024-06-25-3e',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 3E',
    type: 'boolean',
    question: 'Lo Slab Allocator del kernel alloca esclusivamente blocchi di dimensione potenza di 2.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Quello che alloca solo potenze di 2 è il Buddy Allocator! Lo Slab Allocator crea cache dimensionate esattamente sulla taglia delle singole strutture dati del kernel, azzerando la frammentazione interna.',
  },
  {
    id: 'pv-2024-06-25-3f',
    category: 'paging-vm',
    exam: '25/06/2024',
    questionRef: 'Domanda 3F',
    type: 'boolean',
    question: 'Una free-list di pagine libere presenta in media una frammentazione interna pari a mezza pagina.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification:
      'Le pagine libere non contengono dati allocati, quindi non hanno alcuna frammentazione interna (che riguarda solo l’ultima pagina allocata di un segmento/processo).',
  },

  // --- 22/01/2024 ---
  {
    id: 'pv-2024-01-22-1c',
    category: 'paging-vm',
    exam: '22/01/2024',
    questionRef: 'Domanda 1C',
    type: 'calc',
    question:
      'Matrice `int A[100][100]` (int = 4 B), A[0][0] all’indirizzo 800, pagine = 800 B, 3 frame totali (1 fisso per il codice, 2 per i dati), LRU. Quanti Page Fault generano un ciclo per colonne (j esterno, i interno) vs un ciclo per righe (i esterno, j interno)?',
    answer: 'Per colonne: 5000 Page Fault;  Per righe: 50 Page Fault',
    justification:
      '1 riga = 100 × 4 B = 400 B → 1 pagina (800 B) contiene esattamente 2 righe → 50 pagine totali. Ciclo per colonne: per ogni colonna visita tutte le 100 righe facendo 50 PF (con 2 frame LRU le pagine vengono espulse prima della colonna successiva) → 100 × 50 = 5000 PF. Ciclo per righe: carica ogni pagina 1 sola volta → 50 PF.',
  },
];
