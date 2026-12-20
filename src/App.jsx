import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Flame,
  HelpCircle,
  Layers,
  LayoutGrid,
  Trash2,
  XCircle,
} from 'lucide-react';
import { CATEGORIES as OS_CATEGORIES, EXAMS as OS_EXAMS } from './data/categories.js';
import { FLASHCARDS as OS_FLASHCARDS } from './data/flashcards.js';
import { QUIZZES as OS_QUIZZES } from './data/quizzes.js';
import { RUST_CATEGORIES, RUST_EXAMS } from './data/rust/categories.js';
import { RUST_FLASHCARDS } from './data/rust/flashcards.js';
import { RUST_QUIZZES } from './data/rust/quizzes.js';
import FlashcardsView from './components/FlashcardsView.jsx';
import QuizView from './components/QuizView.jsx';
import ExamSimView from './components/ExamSimView.jsx';

const STORAGE_KEY = 'pds_study_hub_progress_v1';
const LEGACY_STORAGE_KEY = 'os_study_hub_progress_v1';
const NOTES_SESSION_KEY = 'pds_study_hub_notes_session_v1';

const SUBJECTS = {
  os: {
    id: 'os',
    name: 'OS Internals',
    subtitle: 'Tutti gli 11 appelli ufficiali (2023–2026) · Flashcards & Quiz con Giustificazione',
    categories: OS_CATEGORIES,
    exams: OS_EXAMS,
    flashcards: OS_FLASHCARDS,
    quizzes: OS_QUIZZES,
  },
  rust: {
    id: 'rust',
    name: 'Rust (Concorrenza & Teoria)',
    subtitle: 'Esercizi da 6pt (2022–2026), Archetipi & Teoria · Flashcards & Quiz con Giustificazione',
    categories: RUST_CATEGORIES,
    exams: RUST_EXAMS,
    flashcards: RUST_FLASHCARDS,
    quizzes: RUST_QUIZZES,
  },
};

export default function App() {
  const [subject, setSubject] = useState('os');
  const [activeTab, setActiveTab] = useState('quiz');
  const [focusCategory, setFocusCategory] = useState('all');

  const [progress, setProgress] = useState(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return { fcStatus: {}, quizResults: {}, examBestScores: {} };
  });

  // Session-only notes (automatically cleared when browser tab/session closes)
  const [sessionNotes, setSessionNotes] = useState(() => {
    try {
      const saved = sessionStorage.getItem(NOTES_SESSION_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      sessionStorage.setItem(NOTES_SESSION_KEY, JSON.stringify(sessionNotes));
    } catch {
      // ignore storage errors
    }
  }, [sessionNotes]);

  const currentSubject = SUBJECTS[subject];

  const switchSubject = (nextSubject) => {
    setSubject(nextSubject);
    setFocusCategory('all');
    if (nextSubject === 'rust' && activeTab === 'examsim') {
      setActiveTab('quiz');
    }
  };

  const handleSaveExamBestScore = (examDate, score15) => {
    setProgress((prev) => {
      const currentBest = prev.examBestScores?.[examDate];
      if (currentBest !== undefined && currentBest >= score15) return prev;
      return {
        ...prev,
        examBestScores: { ...(prev.examBestScores || {}), [examDate]: score15 },
      };
    });
  };

  const handleRateFlashcard = (id, status) => {
    setProgress((prev) => ({
      ...prev,
      fcStatus: { ...prev.fcStatus, [id]: status },
    }));
  };

  const handleRecordQuiz = (id, status) => {
    setProgress((prev) => ({
      ...prev,
      quizResults: { ...prev.quizResults, [id]: status },
    }));
  };

  const handleSaveNote = (id, text) => {
    setSessionNotes((prev) => {
      const next = { ...prev };
      if (!text) delete next[id];
      else next[id] = text;
      return next;
    });
  };

  const handleReset = () => {
    if (window.confirm('Vuoi azzerare tutti i progressi salvati (Flashcard, Quiz, Simulazioni e Note)?')) {
      setProgress({ fcStatus: {}, quizResults: {}, examBestScores: {} });
      setSessionNotes({});
    }
  };

  const knownCards = currentSubject.flashcards.filter(
    (c) => progress.fcStatus[c.id] === 'known'
  ).length;
  const correctQuizzes = currentSubject.quizzes.filter(
    (q) => progress.quizResults[q.id] === 'correct'
  ).length;
  const wrongQuizzes = currentSubject.quizzes.filter(
    (q) => progress.quizResults[q.id] === 'wrong'
  ).length;

  return (
    <div className="app-shell">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div className="subject-switcher" role="tablist" aria-label="Seleziona materia">
          <button
            className={`subject-btn ${subject === 'os' ? 'active-os' : ''}`}
            onClick={() => switchSubject('os')}
          >
            <Cpu size={16} /> OS Internals ({OS_QUIZZES.length} quiz)
          </button>
          <button
            className={`subject-btn ${subject === 'rust' ? 'active-rust' : ''}`}
            onClick={() => switchSubject('rust')}
          >
            <Flame size={16} /> Rust ({RUST_QUIZZES.length} quiz)
          </button>
        </div>

        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
          Programmazione di Sistema · PoliTO
        </span>
      </div>

      <header className="topbar">
        <div className="brand">
          <div
            className="brand-icon"
            style={
              subject === 'rust'
                ? { background: 'linear-gradient(135deg, #f97316, #ef4444)' }
                : undefined
            }
          >
            {subject === 'rust' ? <Flame size={22} /> : <Cpu size={22} />}
          </div>
          <div>
            <h1>PDS Study Hub — {currentSubject.name}</h1>
            <p>{currentSubject.subtitle}</p>
          </div>
        </div>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setActiveTab('quiz')}
          >
            <HelpCircle size={16} /> Quiz Esame ({currentSubject.quizzes.length})
          </button>
          <button
            className={`nav-tab ${activeTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => setActiveTab('flashcards')}
          >
            <Layers size={16} /> Flashcards ({currentSubject.flashcards.length})
          </button>
          <button
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <LayoutGrid size={16} /> Categorie
          </button>
          {subject === 'os' && (
            <button
              className={`nav-tab ${activeTab === 'examsim' ? 'active' : ''}`}
              onClick={() => setActiveTab('examsim')}
            >
              <ClipboardCheck size={16} /> Simula Appello (11)
            </button>
          )}
        </nav>

        <div className="stats-strip">
          <span className="stat-chip">
            <CheckCircle2 size={14} color="#10b981" />
            {correctQuizzes}
            <XCircle size={14} color="#f87171" style={{ marginLeft: 4 }} />
            {wrongQuizzes}
            <span style={{ color: '#94a3b8' }}>/ {currentSubject.quizzes.length}</span>
          </span>
          <span className="stat-chip">
            <Layers size={14} color="#818cf8" />
            Card: {knownCards}/{currentSubject.flashcards.length}
          </span>
          <button className="btn-ghost" onClick={handleReset} title="Azzera progressi">
            <Trash2 size={14} /> Reset
          </button>
        </div>
      </header>

      <main>
        {activeTab === 'quiz' && (
          <QuizView
            categories={currentSubject.categories}
            exams={currentSubject.exams}
            quizzes={currentSubject.quizzes}
            quizResults={progress.quizResults}
            onRecordResult={handleRecordQuiz}
            sessionNotes={sessionNotes}
            onSaveNote={handleSaveNote}
            initialCategory={focusCategory}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            categories={currentSubject.categories}
            flashcards={currentSubject.flashcards}
            fcStatus={progress.fcStatus}
            onRate={handleRateFlashcard}
            initialCategory={focusCategory}
          />
        )}

        {activeTab === 'examsim' && subject === 'os' && (
          <ExamSimView
            quizzes={OS_QUIZZES}
            examBestScores={progress.examBestScores || {}}
            onSaveBestScore={handleSaveExamBestScore}
          />
        )}

        {activeTab === 'overview' && (
          <div className="cat-grid">
            {currentSubject.categories.map((cat) => {
              const catQuizzes = currentSubject.quizzes.filter((q) => q.category === cat.id);
              const catCorrect = catQuizzes.filter(
                (q) => progress.quizResults[q.id] === 'correct'
              ).length;
              const catWrong = catQuizzes.filter(
                (q) => progress.quizResults[q.id] === 'wrong'
              ).length;
              const catUnanswered = catQuizzes.length - catCorrect - catWrong;
              const catCards = currentSubject.flashcards.filter((f) => f.category === cat.id);
              const catKnown = catCards.filter(
                (f) => progress.fcStatus[f.id] === 'known'
              ).length;
              const correctPct = catQuizzes.length
                ? (catCorrect / catQuizzes.length) * 100
                : 0;
              const wrongPct = catQuizzes.length
                ? (catWrong / catQuizzes.length) * 100
                : 0;

              return (
                <div key={cat.id} className="cat-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      className="badge"
                      style={{ background: cat.bg, color: cat.color }}
                    >
                      {cat.shortLabel}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
                      {Math.round(correctPct)}% corrette
                    </span>
                  </div>

                  <h3>{cat.label}</h3>
                  <p>{cat.description}</p>

                  <div className="summary-progress" style={{ marginBottom: 4 }}>
                    <div className="summary-seg-correct" style={{ width: `${correctPct}%` }} />
                    <div className="summary-seg-wrong" style={{ width: `${wrongPct}%` }} />
                  </div>

                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ color: '#6ee7b7' }}>✓ {catCorrect} giuste</span>
                    <span style={{ color: '#fca5a5' }}>✗ {catWrong} sbagliate</span>
                    <span style={{ color: '#94a3b8' }}>○ {catUnanswered} rimaste</span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    Flashcards imparate: <strong>{catKnown}/{catCards.length}</strong>
                  </div>

                  <div className="cat-card-actions">
                    <button
                      className="btn-primary"
                      style={{ flex: 1, background: cat.color }}
                      onClick={() => {
                        setFocusCategory(cat.id);
                        setActiveTab('quiz');
                      }}
                    >
                      Apri Quiz
                    </button>
                    <button
                      className="btn-secondary"
                      style={{ flex: 1 }}
                      onClick={() => {
                        setFocusCategory(cat.id);
                        setActiveTab('flashcards');
                      }}
                    >
                      Apri Flashcards
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
