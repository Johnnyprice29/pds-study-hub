export const CATEGORIES = [
  {
    id: 'paging-vm',
    label: 'Paging & Memoria Virtuale',
    shortLabel: 'Paging & VM',
    color: '#6366f1',
    bg: 'rgba(99, 102, 241, 0.14)',
    description: 'Paginazione gerarchica, IPT, TLB, EAT, PFF, LRU, Working Set, Thrashing, Matrici.',
  },
  {
    id: 'filesystem',
    label: 'File Systems',
    shortLabel: 'File Systems',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.14)',
    description: 'Unix Inode, Indici 2-livelli, FAT32, Linked List, Bitmap/FCB, lseek e complessità.',
  },
  {
    id: 'storage-raid-io',
    label: 'Mass Storage, RAID & I/O',
    shortLabel: 'Storage & I/O',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    description: 'HDD (RPM, Transfer Rate, Head Crash), SSD/FTL, Scheduling, RAID MTTDL, DMA, Polling/Interrupt.',
  },
  {
    id: 'os161-vm',
    label: 'OS161 — Memoria Virtuale',
    shortLabel: 'OS161 VM',
    color: '#ec4899',
    bg: 'rgba(236, 72, 153, 0.14)',
    description: 'dumbvm, MIPS kuseg/kseg0/kseg1, ram_stealmem, as_define_region, as_copy, conversioni hex.',
  },
  {
    id: 'os161-sync',
    label: 'OS161 — Thread, Sync & Syscall',
    shortLabel: 'OS161 Sync/Sys',
    color: '#06b6d4',
    bg: 'rgba(6, 182, 212, 0.14)',
    description: 'switchframe/trapframe, spinlock, wchan, P/V, lock/CV, conf.kern, waitpid, read/write.',
  },
];

export const EXAMS = [
  '03/07/2026',
  '15/06/2026',
  '16/01/2026',
  '01/09/2025',
  '03/07/2025',
  '13/01/2025',
  '02/09/2024',
  '11/07/2024',
  '25/06/2024',
  '22/01/2024',
  '04/09/2023',
];

export const getCategoryMeta = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
