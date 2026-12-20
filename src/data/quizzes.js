import { QUIZZES_PAGING_VM } from './quizzesPagingVm.js';
import { QUIZZES_FILESYSTEM } from './quizzesFilesystem.js';
import { QUIZZES_STORAGE_IO } from './quizzesStorageIo.js';
import { QUIZZES_OS161_VM } from './quizzesOs161Vm.js';
import { QUIZZES_OS161_SYNC } from './quizzesOs161Sync.js';
import { QUIZZES_EXAM_EXTRAS } from './quizzesExamExtras.js';

export const QUIZZES = [
  ...QUIZZES_PAGING_VM,
  ...QUIZZES_FILESYSTEM,
  ...QUIZZES_STORAGE_IO,
  ...QUIZZES_OS161_VM,
  ...QUIZZES_OS161_SYNC,
  ...QUIZZES_EXAM_EXTRAS,
];
