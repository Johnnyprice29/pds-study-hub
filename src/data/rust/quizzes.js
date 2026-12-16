import { RUST_QUIZZES_MEMORY } from './quizzesMemory.js';
import { RUST_QUIZZES_THEORY } from './quizzesTheory.js';
import { RUST_QUIZZES_CONCURRENCY } from './quizzesConcurrency.js';

export const RUST_QUIZZES = [
  ...RUST_QUIZZES_MEMORY,
  ...RUST_QUIZZES_THEORY,
  ...RUST_QUIZZES_CONCURRENCY,
];
