export const QUIZZES_FILESYSTEM = [
  // --- 03/07/2026 ---
  {
    id: 'fs-2026-07-03-2a',
    category: 'filesystem',
    exam: '03/07/2026',
    questionRef: 'Domanda 2A',
    type: 'calc',
    question:
      'FAT32 (ptr 32 bit, blocchi 4 KB). Un eseguibile è grande 299 KB; il suo text segment è grande 43 KB e inizia al byte 33800. Calcolare: (1) entry lette nella FAT per il 1° byte del segmento, (2) blocchi disco letti per l’intero segmento, (3) frammentazione interna dell’intero file.',
    answer: '(1) 8 entry FAT; (2) 12 blocchi dati; (3) 1 KB (1024 B)',
    justification:
      '(1) Byte 33800 cade nel blocco floor(33800 / 4096) = 8 → si attraversano 8 entry nella FAT. (2) Ultimo byte del segmento = 33800 + 44032 - 1 = 77831 → blocco floor(77831 / 4096) = 19. Blocchi da 8 a 19 inclusi = 19 - 8 + 1 = 12 blocchi (NON ceil(43/4) = 11 perché disallineato!). (3) ceil(299/4) = 75 blocchi = 300 KB → framm. = 300 - 299 = 1 KB.',
  },
  {
    id: 'fs-2026-07-03-2b',
    category: 'filesystem',
    exam: '03/07/2026',
    questionRef: 'Domanda 2B',
    type: 'calc',
    question:
      'Sia fs la dimensione di un file con 32 KB < fs ≤ 40 KB. (1) Per quale intervallo di fs la frammentazione interna ASSOLUTA è identica con blocchi da 2 KB, 4 KB e 8 KB? (2) Esiste fs (con framm > 0) che dia la stessa frammentazione RELATIVA tra blocchi da 2 KB e 8 KB?',
    answer: '(1) Intervallo [38 KB, 40 KB] (o (38 KB, 40 KB]); (2) Impossibile',
    justification:
      '(1) Affinché i blocchi da 2, 4 e 8 KB terminino tutti allo stesso confine di 40 KB (avendo quindi lo stesso residuo 40 KB - fs), fs deve cadere nell’ultimo blocco da 2 KB prima di 40 KB: tra 38 KB e 40 KB. (2) Sullo stesso multiplo di 8 KB, x/2 KB = x/8 KB è impossibile per x > 0; negli altri intervalli l’unica soluzione dà fs = 32 KB (fuori dominio e con framm. nulla).',
  },

  // --- 15/06/2026 ---
  {
    id: 'fs-2026-06-15-2ab',
    category: 'filesystem',
    exam: '15/06/2026',
    questionRef: 'Domanda 2A–2B',
    type: 'calc',
    question:
      'Unix Inode (12 diretti, 1 singolo, 1 doppio, 1 triplo), blocchi 4 KB, ptr 32 bit (4 B). (A) Calcolare la dimensione massima del file. (B) Per un file da 20.002 KB calcolare blocchi dati, blocchi indice totali e frammentazione interna dati.',
    answer: '(A) 4 TB + 4 GB + 4 MB + 48 KB (~4.004 TB); (B) 5001 dati, 6 blocchi indice, framm. 2 KB (2048 B)',
    justification:
      'K = 4096 / 4 = 1024. Diretti = 48 KB; Singolo = 4 MB; Doppio = 4 GB; Triplo = 4 TB. Per 20.002 KB: ceil(20002/4) = 5001 blocchi dati (framm. = 5001×4 - 20002 = 2 KB). Indici: tolti 12 diretti e 1024 del singolo (1 indice) restano 3965 blocchi nel doppio → 1 radice L1 + ceil(3965/1024) = 4 blocchi L2 → 1 + 1 + 4 = 6 blocchi indice.',
    duplicateNote: 'Stesso schema di 11/07/2024 Q2A–2B (25.600 KB → 6400 dati, 8 indici) e 03/07/2025 Q2C (70.481 KB → 17.621 dati, 19 indici).',
  },
  {
    id: 'fs-2026-06-15-2c',
    category: 'filesystem',
    exam: '15/06/2026',
    questionRef: 'Domanda 2C',
    type: 'calc',
    question:
      'File di testo da 18.000 B con righe variabili terminate da \\n (1 B): lunghezza media = 60 caratteri (escluso \\n), max = 120 caratteri (escluso \\n). Calcolare: (1) numero di righe, (2) MINIMO righe complete in 1 blocco da 4 KB, (3) MASSIMO righe complete in 1 blocco da 4 KB.',
    answer: '(1) ~295 righe; (2) Min = 33 righe; (3) Max = 180 righe',
    justification:
      'Includendo \\n: media = 61 B, max = 121 B. (1) n_r = 18000 / 61 ≈ 295 righe. (2) Caso peggiore (tutte lunghe 121 B): floor(4096 / 121) = 33 righe. (3) Per massimizzare le righe nel blocco da 4096 B rispettando il totale di 18.000 B, le restanti (295 - k) righe fuori dal blocco sono lunghe al massimo 121 B: floor(295 - (17995 - 4096)/121) = floor(295 - 114.86) = 180 righe.',
  },

  // --- 16/01/2026 ---
  {
    id: 'fs-2026-01-16-2abc',
    category: 'filesystem',
    exam: '16/01/2026',
    questionRef: 'Domanda 2A–2C',
    type: 'calc',
    question:
      'Allocazione indicizzata pura a 2 livelli (1 blocco L1 → blocchi L2 → blocchi dati), blocco 4 KB, ptr 4 B. (A) Max file size. (B) File da 73.011 KB: blocchi dati, L2, L1, framm. dati e framm. indici. (C) Dove si trova il double (8 B) di indice n = 250.000 (0-based)?',
    answer: '(A) 4 GB; (B) 18.253 dati, 18 L2, 1 L1, framm. dati 1024 B, framm. indici 4740 B; (C) blocco dati 488 (L2[0], entry 488)',
    justification:
      'K = 1024 → max = 1024² × 4 KB = 4 GB. Per 73.011 KB: ceil(73011/4) = 18.253 blocchi dati (framm. = 1024 B); L2 = ceil(18253/1024) = 18; L1 = 1. Framm. indici = (1024-18)×4 + (18×1024 - 18253)×4 = 4024 + 716 = 4740 B. Elemento 250.000: byte 2.000.000 → floor(2.000.000 / 4096) = 488 → blocco L2 #0, entry 488.',
  },
  {
    id: 'fs-2026-01-16-2d1',
    category: 'filesystem',
    exam: '16/01/2026',
    questionRef: 'Domanda 2D.1',
    type: 'boolean',
    question: 'In un’allocazione indicizzata a 2 livelli, aumentare la dimensione del blocco (a parità di dimensione del puntatore) aumenta la dimensione massima di un file.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'Se il blocco B raddoppia, raddoppia anche K = B / S_ptr, quindi K²·B cresce proporzionalmente a B³!',
  },
  {
    id: 'fs-2026-01-16-2d2',
    category: 'filesystem',
    exam: '16/01/2026',
    questionRef: 'Domanda 2D.2',
    type: 'boolean',
    question: 'In un’allocazione indicizzata pura a 2 livelli, l’accesso casuale a un blocco richiede un numero O(1) di letture di blocchi indice.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'Servono sempre esattamente 2 letture di blocchi indice (L1 poi L2), indipendentemente dalla dimensione del file: O(1).',
  },
  {
    id: 'fs-2026-01-16-2d4',
    category: 'filesystem',
    exam: '16/01/2026',
    questionRef: 'Domanda 2D.4',
    type: 'boolean',
    question: 'In un’allocazione indicizzata a 2 livelli, i blocchi indice soffrono necessariamente di frammentazione interna anche quando la dimensione del file è multiplo esatto del blocco.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'Anche se il file riempie perfettamente i blocchi dati e i blocchi L2, il blocco radice L1 resta parzialmente vuoto per qualsiasi file più piccolo della dimensione massima assoluta (4 GB).',
  },

  // --- 01/09/2025 ---
  {
    id: 'fs-2025-09-01-3b1',
    category: 'filesystem',
    exam: '01/09/2025',
    questionRef: 'Domanda 3B.1',
    type: 'boolean',
    question: 'Eseguendo una ricerca binaria direttamente su un file ordinato a righe fisse, tutte le strategie di allocazione danno costo O(log N) perché algoritmo e allocazione operano a livelli indipendenti.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Il costo totale è (passi algoritmo) × (costo di un accesso casuale lseek): in Linked List / FAT ogni salto casuale costa O(N), portando la ricerca binaria a O(N log N)!',
  },
  {
    id: 'fs-2025-09-01-3b3',
    category: 'filesystem',
    exam: '01/09/2025',
    questionRef: 'Domanda 3B.3',
    type: 'boolean',
    question: 'Su file system con FAT o lista concatenata, la ricerca binaria su file ha costo O(N log N), quindi una semplice scansione lineare O(N) è asintoticamente migliore.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'O(log N) salti × O(N) per attraversare la catena a ogni salto = O(N log N), asintoticamente peggiore di leggere il file sequenzialmente una volta sola in O(N).',
  },
  {
    id: 'fs-2025-09-01-3b4',
    category: 'filesystem',
    exam: '01/09/2025',
    questionRef: 'Domanda 3B.4',
    type: 'boolean',
    question: 'Poiché gli inode non supportano l’accesso casuale/diretto, non garantiscono la ricerca binaria su file in O(log N).',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Gli inode SUPPORTANO l’accesso diretto in tempo costante O(1) (al massimo 1–3 livelli di indirezione), quindi la ricerca binaria resta O(log N)!',
  },
  {
    id: 'fs-2025-09-01-3b5',
    category: 'filesystem',
    exam: '01/09/2025',
    questionRef: 'Domanda 3B.5',
    type: 'boolean',
    question: 'Sebbene FAT richieda scorrimento sequenziale della catena dei blocchi, può essere molto più efficiente delle liste collegate su disco.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'La tabella FAT viene mantenuta/cachata in RAM, quindi seguire i puntatori avviene in memoria anziché richiedere un I/O disco per ogni blocco della catena.',
  },

  // --- 03/07/2025 ---
  {
    id: 'fs-2025-07-03-3a1',
    category: 'filesystem',
    exam: '03/07/2025',
    questionRef: 'Domanda 3A.1',
    type: 'boolean',
    question: 'Un’applicazione che usa un file con header e sezioni può presupporre che header e sezioni siano automaticamente allineati ai confini dei blocchi disco.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Il file system espone un flusso continuo di byte; i confini dei blocchi fisici sono trasparenti e non impongono alcun allineamento alle strutture applicative.',
  },
  {
    id: 'fs-2025-07-03-3b1',
    category: 'filesystem',
    exam: '03/07/2025',
    questionRef: 'Domanda 3B.1',
    type: 'boolean',
    question: 'A parità di dimensione del blocco disco, la frammentazione interna è identica per allocazione contigua, lista concatenata (senza FAT) e inode.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Nella lista concatenata senza FAT ogni blocco sacrifica byte (es. 4 B) per il puntatore al blocco successivo (4092 B utili invece di 4096 B), cambiando il numero di blocchi allocati e lo spazio sprecato nell’ultimo blocco.',
  },

  // --- 13/01/2025 ---
  {
    id: 'fs-2025-01-13-2',
    category: 'filesystem',
    exam: '13/01/2025',
    questionRef: 'Domanda 2',
    type: 'calc',
    question:
      'Blocchi da 8 KB. Partizione con N_M blocchi metadati e N_D blocchi dati. N_M/4 blocchi sono usati per la bitmap (1 bit/blocco dati) e N_M/4 per FCB da 256 B (max 16K file). Calcolare: (A) N_D/N_M, (B) max intervallo libero contiguo (ottimo e peggiore) se liberi/usati = 1/3, (C) N_M, N_D e |bitmap|.',
    answer: '(A) N_D/N_M = 16K; (B) Ottimo = 4K·N_M, Peggiore = 1 blocco; (C) N_M = 2K, N_D = 32M, |bitmap| = 4 MB',
    justification:
      '(A) Bit nella bitmap = (N_M/4) × 8 KB × 8 = 16K·N_M → N_D/N_M = 16K. (B) Liberi = 1/(1+3) N_D = 4K·N_M; caso ottimo tutti adiacenti = 4K·N_M, peggiore tutti isolati = 1 blocco. (C) FCB/blocco = 8192/256 = 32 → 32 × (N_M/4) = 8·N_M = 16K → N_M = 2K; N_D = 16K × 2K = 32M blocchi; |bitmap| = (2K/4) × 8 KB = 4 MB.',
  },

  // --- 02/09/2024 ---
  {
    id: 'fs-2024-09-02-2',
    category: 'filesystem',
    exam: '02/09/2024',
    questionRef: 'Domanda 2',
    type: 'calc',
    question:
      'Linked Allocation su disco con blocchi da 4 KB e file da 5 MB (5.242.880 B). Confrontare numero di blocchi e overhead percentuale dei puntatori usando puntatori da 4 B vs 2 B.',
    answer: '4 B → 1282 blocchi (0.098%);  2 B → 1281 blocchi (0.049%, si risparmia 1 blocco)',
    justification:
      'Con ptr 4 B: 4092 B utili/blocco → ceil(5242880/4092) = 1282 blocchi; overhead = 1282×4 / 5242880 ≈ 0.098%. Con ptr 2 B: 4094 B utili/blocco → ceil(5242880/4094) = 1281 blocchi; overhead = 1281×2 / 5242880 ≈ 0.049%.',
  },

  // --- 11/07/2024 ---
  {
    id: 'fs-2024-07-11-2c',
    category: 'filesystem',
    exam: '11/07/2024',
    questionRef: 'Domanda 2C',
    type: 'calc',
    question:
      'Su un file da 10 GB (blocchi da 4 KB, numerati da 0) si esegue `lseek(fd, -1048576, SEEK_END)`. Qual è il blocco logico raggiunto e qual è l’offset interno?',
    answer: 'Blocco logico 2.621.184, offset interno = 0',
    justification:
      'Totale blocchi del file = 10 GB / 4 KB = 10 × 2^18 = 2.621.440 blocchi. Spostamento indietro = -1 MB = -256 blocchi esatti → blocco 2.621.440 - 256 = 2.621.184 con offset interno 0.',
    duplicateNote: 'Simile a 04/09/2023 Q2C (file da 20490.5 KB - 1 MB → blocco 4866 con offset interno 2.5 KB = 2560 B).',
  },

  // --- 25/06/2024 ---
  {
    id: 'fs-2024-06-25-2a',
    category: 'filesystem',
    exam: '25/06/2024',
    questionRef: 'Domanda 2A',
    type: 'calc',
    question:
      'Allocazione con blocchi indice concatenati in lista (Linked Index), blocchi 4 KB, ptr 4 B, file da 23.033 KB. Calcolare blocchi dati, frammentazione dati, numero blocchi indice e frammentazione nei blocchi indice.',
    answer: '5759 dati (framm. 3 KB), 6 blocchi indice (framm. indici = 1516 B)',
    justification:
      'Blocchi dati = ceil(23033 / 4) = 5759 (framm. = 5759×4 - 23033 = 3 KB). Ogni blocco indice ha 1024 puntatori ma 1 serve per puntare al blocco indice successivo → 1023 puntatori utili! Blocchi indice = ceil(5759 / 1023) = 6. Slot vuoti = 6×1023 - 5759 = 379 → 379 × 4 B = 1516 B.',
  },

  // --- 22/01/2024 ---
  {
    id: 'fs-2024-01-22-3a',
    category: 'filesystem',
    exam: '22/01/2024',
    questionRef: 'Domanda 3A',
    type: 'boolean',
    question: 'Le bitmap sono migliori delle liste concatenate per cercare intervalli contigui di frame o blocchi liberi.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'La bitmap consente scansioni compatte su word/bitmask per trovare sequenze contigue, mentre la lista concatenata richiede una scansione lineare O(N).',
  },
  {
    id: 'fs-2024-01-22-3b',
    category: 'filesystem',
    exam: '22/01/2024',
    questionRef: 'Domanda 3B',
    type: 'boolean',
    question: 'In un sistema paginato, le free-list sono la soluzione migliore sia per la memoria dei processi utente sia per quella del kernel.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Sono ottime in O(1) per i processi utente (non richiedono contiguità fisica), ma non per il kernel quando necessita di blocchi fisicamente contigui.',
  },
  {
    id: 'fs-2024-01-22-3c',
    category: 'filesystem',
    exam: '22/01/2024',
    questionRef: 'Domanda 3C',
    type: 'boolean',
    question: 'I blocchi liberi di un file system basato su inode si gestiscono meglio con una bitmap piuttosto che con una free-list.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Gli inode non richiedono blocchi contigui, quindi prelevare il primo blocco libero dalla testa di una free-list (o grouping) costa O(1), meglio della ricerca in bitmap.',
  },
  {
    id: 'fs-2024-01-22-3d',
    category: 'filesystem',
    exam: '22/01/2024',
    questionRef: 'Domanda 3D',
    type: 'boolean',
    question: 'Cercare un frame libero in una free-list ha costo lineare O(N) se si usa una Page Table a 2 livelli.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'Anche le sottotabelle di una Page Table a 2 livelli occupano 1 sola pagina ciascuna (nessuna contiguità multi-pagina richiesta), quindi l’estrazione dalla free-list resta O(1).',
  },
  {
    id: 'fs-2024-01-22-3e',
    category: 'filesystem',
    exam: '22/01/2024',
    questionRef: 'Domanda 3E',
    type: 'boolean',
    question: 'Una free-list concatenata ordinata per indirizzo ha costo lineare O(N) sia per allocare intervalli contigui sia per liberare blocchi.',
    options: ['SÌ', 'NO'],
    answer: 'SÌ',
    justification: 'L’allocazione scorre la lista per trovare uno spazio contiguo adatto (O(N)), e la liberazione deve scorrerla per mantenere l’ordinamento ed effettuare il coalescing (O(N)).',
  },
  {
    id: 'fs-2024-01-22-3f',
    category: 'filesystem',
    exam: '22/01/2024',
    questionRef: 'Domanda 3F',
    type: 'boolean',
    question: 'Una bitmap offre prestazioni temporali migliori di una free-list in un file system basato su FAT.',
    options: ['SÌ', 'NO'],
    answer: 'NO',
    justification: 'La FAT non richiede blocchi contigui e può implementare la free-list direttamente collegando le entry libere della FAT in O(1).',
  },

  // --- 04/09/2023 ---
  {
    id: 'fs-2023-09-04-2a',
    category: 'filesystem',
    exam: '04/09/2023',
    questionRef: 'Domanda 2A',
    type: 'calc',
    question:
      'Partizione da 2 TB (512M blocchi da 4 KB) con Unix Inode. Il file più piccolo è 8 MB (2K blocchi, già double indirect) e il più grande è 8 GB (2M blocchi, triple indirect). Calcolare il numero massimo di file con double indirect (N2) e con triple indirect (N3).',
    answer: 'N2 = 255K file;  N3 = 511 file',
    justification:
      'Per massimizzare N2: riserviamo 1 file massimo da 8 GB (2M blocchi) e facciamo tutti gli altri da 8 MB (2K blocchi): floor((512M - 2M) / 2K) = 255K file. Per massimizzare N3: riserviamo 1 file minimo da 8 MB (2K blocchi) e facciamo tutti gli altri della minima taglia triple indirect (12 + 1024 + 1M + 1 = 1M + 1037 blocchi): floor((512M - 2K) / (1M + 1037)) = 511 file.',
  },
];
