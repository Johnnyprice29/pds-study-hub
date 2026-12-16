import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  StickyNote,
  Trash2,
  XCircle,
} from 'lucide-react';
const TYPE_LABELS = {
  all: 'Tutti i tipi',
  boolean: 'Solo Sì / No',
  mcq: 'Scelta Multipla',
  calc: 'Calcoli & Codice',
};

function FormattedText({ text }) {
  if (!text) return null;
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('`') && part.endsWith('`') ? (
          <code key={i} className="inline-code">
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function QuizView({
  categories,
  exams,
  quizzes,
  quizResults,
  onRecordResult,
  sessionNotes,
  onSaveNote,
  initialCategory = 'all',
}) {
  const getCatMeta = (id) => categories.find((c) => c.id === id) || categories[0];
  const [category, setCategory] = useState(initialCategory);
  const [exam, setExam] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Local per-session revealed / chosen answers
  const [selectedOptions, setSelectedOptions] = useState({});
  const [revealedCalc, setRevealedCalc] = useState({});

  // Keep cards answered during the current filter view pinned on screen so they don't vanish
  // before the user can see if they got them right and read the justification!
  const [pinnedInFilter, setPinnedInFilter] = useState({});

  // Which note panels are currently open — intentionally resets when changing view/filters
  // so notes return hidden when coming back to a question!
  const [openNotes, setOpenNotes] = useState({});

  // Simulation mode (15 random questions)
  const [simIds, setSimIds] = useState(null);

  useEffect(() => {
    setCategory(initialCategory);
    setExam('all');
    setTypeFilter('all');
    setStatusFilter('all');
    setSimIds(null);
    setOpenNotes({});
  }, [initialCategory, categories]);

  // Collapse open notes and unpin previously answered cards when switching filters/views
  useEffect(() => {
    setOpenNotes({});
    setPinnedInFilter({});
  }, [category, exam, typeFilter, statusFilter, simIds]);

  // Base set (before statusFilter) used to compute live summary stats for the active category/exam/type
  const scopeList = useMemo(() => {
    if (simIds) {
      return simIds
        .map((id) => quizzes.find((q) => q.id === id))
        .filter(Boolean);
    }

    const qText = search.trim().toLowerCase();
    return quizzes.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (exam !== 'all' && item.exam !== exam) return false;
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (qText) {
        const hay = `${item.question} ${item.answer} ${item.justification} ${item.exam} ${item.code || ''} ${sessionNotes[item.id] || ''}`.toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });
  }, [quizzes, simIds, category, exam, typeFilter, search, sessionNotes]);

  const summary = useMemo(() => {
    const total = scopeList.length;
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    let withNotes = 0;

    scopeList.forEach((item) => {
      const st = quizResults[item.id];
      if (st === 'correct') correct += 1;
      else if (st === 'wrong') wrong += 1;
      else unanswered += 1;

      if (sessionNotes[item.id] && sessionNotes[item.id].trim().length > 0) {
        withNotes += 1;
      }
    });

    const answered = correct + wrong;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : null;
    const correctPct = total > 0 ? (correct / total) * 100 : 0;
    const wrongPct = total > 0 ? (wrong / total) * 100 : 0;

    return { total, correct, wrong, unanswered, answered, accuracy, correctPct, wrongPct, withNotes };
  }, [scopeList, quizResults, sessionNotes]);

  const filtered = useMemo(() => {
    let list = scopeList.filter((item) => {
      if (pinnedInFilter[item.id]) return true;
      if (statusFilter === 'unanswered' && quizResults[item.id]) return false;
      if (statusFilter === 'wrong' && quizResults[item.id] !== 'wrong') return false;
      if (statusFilter === 'correct' && quizResults[item.id] !== 'correct') return false;
      if (statusFilter === 'notes' && !(sessionNotes[item.id] && sessionNotes[item.id].trim())) {
        return false;
      }
      return true;
    });

    if (shuffleSeed > 0 && !simIds) {
      list = [...list];
      for (let i = list.length - 1; i > 0; i -= 1) {
        const j = Math.floor(((Math.sin(shuffleSeed * 7919 + i * 104729) + 1) / 2) * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [scopeList, statusFilter, shuffleSeed, simIds, quizResults, sessionNotes, pinnedInFilter]);

  const startSimulation = () => {
    const pool = category === 'all'
      ? [...quizzes]
      : quizzes.filter((q) => q.category === category);
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, Math.min(15, pool.length)).map((q) => q.id);
    setSelectedOptions({});
    setRevealedCalc({});
    setStatusFilter('all');
    setOpenNotes({});
    setSimIds(picked);
  };

  const handleSelectOption = (quiz, opt) => {
    if (selectedOptions[quiz.id]) return;
    const isCorrect = opt === quiz.answer;
    setPinnedInFilter((prev) => ({ ...prev, [quiz.id]: true }));
    setSelectedOptions((prev) => ({ ...prev, [quiz.id]: opt }));
    onRecordResult(quiz.id, isCorrect ? 'correct' : 'wrong');
  };

  const handleRetryCard = (quizId) => {
    setSelectedOptions((prev) => {
      const copy = { ...prev };
      delete copy[quizId];
      return copy;
    });
    setRevealedCalc((prev) => {
      const copy = { ...prev };
      delete copy[quizId];
      return copy;
    });
  };

  const toggleNote = (quizId) => {
    setOpenNotes((prev) => ({ ...prev, [quizId]: !prev[quizId] }));
  };

  const simScore = useMemo(() => {
    if (!simIds) return null;
    let answered = 0;
    let correct = 0;
    simIds.forEach((id) => {
      const q = quizzes.find((x) => x.id === id);
      if (!q) return;
      if (q.type === 'calc') {
        if (revealedCalc[id] === 'graded-correct') {
          answered += 1;
          correct += 1;
        } else if (revealedCalc[id] === 'graded-wrong') {
          answered += 1;
        }
      } else if (selectedOptions[id]) {
        answered += 1;
        if (selectedOptions[id] === q.answer) correct += 1;
      }
    });
    return { answered, correct, total: simIds.length };
  }, [simIds, quizzes, selectedOptions, revealedCalc]);

  const activeScopeLabel = simIds
    ? 'Simulazione in corso'
    : category === 'all'
      ? 'Tutte le categorie'
      : getCatMeta(category).label;

  return (
    <div>
      {simIds ? (
        <div className="sim-banner">
          <div>
            <strong style={{ fontSize: '1rem' }}>
              Simulazione Esame Attiva ({simScore.answered}/{simScore.total} risposte ·{' '}
              <span style={{ color: '#6ee7b7' }}>{simScore.correct} corrette</span>)
            </strong>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
              Ogni domanda mostra subito risposta esatta e giustificazione completa.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-secondary" onClick={startSimulation}>
              <Shuffle size={15} /> Nuova simulazione
            </button>
            <button className="btn-ghost" onClick={() => setSimIds(null)}>
              Esci dalla simulazione
            </button>
          </div>
        </div>
      ) : (
        <div className="filter-panel">
          <div className="pill-row">
            <button
              className={`cat-pill ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              Tutte ({quizzes.length})
            </button>
            {categories.map((c) => {
              const count = quizzes.filter((q) => q.category === c.id).length;
              return (
                <button
                  key={c.id}
                  className={`cat-pill ${category === c.id ? 'active' : ''}`}
                  style={
                    category === c.id
                      ? { background: c.color, borderColor: c.color }
                      : undefined
                  }
                  onClick={() => setCategory(c.id)}
                >
                  {c.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          <div className="controls-row">
            <div className="search-box">
              <Search size={15} />
              <input
                type="text"
                placeholder="Cerca parola chiave nei quiz, giustificazioni o note..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="select-input"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
            >
              <option value="all">Tutti gli appelli ({exams.length})</option>
              {exams.map((ex) => (
                <option key={ex} value={ex}>
                  Appello {ex}
                </option>
              ))}
            </select>

            <select
              className="select-input"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              {Object.entries(TYPE_LABELS).map(([k, lbl]) => (
                <option key={k} value={k}>
                  {lbl}
                </option>
              ))}
            </select>

            <select
              className="select-input"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Stato: Tutte</option>
              <option value="unanswered">Solo non risposte</option>
              <option value="wrong">Solo sbagliate</option>
              <option value="correct">Solo giuste</option>
              <option value="notes">Solo con note</option>
            </select>

            <button
              className="btn-secondary"
              onClick={() => setShuffleSeed((s) => s + 1)}
            >
              <Shuffle size={15} /> Mescola
            </button>

            <button className="btn-primary" onClick={startSimulation}>
              <Play size={15} /> Simulazione (15)
            </button>
          </div>
        </div>
      )}

      {/* LIVE SUMMARY BAR: Giuste / Sbagliate / Non risposte */}
      <div className="summary-bar">
        <div className="summary-top">
          <div style={{ fontSize: '0.88rem', color: '#e2e8f0' }}>
            <strong>Riepilogo — {activeScopeLabel}</strong>
            {exam !== 'all' && !simIds && (
              <span style={{ color: '#94a3b8' }}> · Appello {exam}</span>
            )}
            <span style={{ color: '#94a3b8' }}>
              {' '}
              (mostrate {filtered.length} di {summary.total})
            </span>
          </div>

          <div className="summary-pills">
            <button
              className="summary-pill correct clickable"
              onClick={() =>
                setStatusFilter((s) => (s === 'correct' ? 'all' : 'correct'))
              }
              title="Clicca per filtrare le risposte giuste"
            >
              <CheckCircle2 size={14} /> Giuste: {summary.correct}
            </button>

            <button
              className="summary-pill wrong clickable"
              onClick={() =>
                setStatusFilter((s) => (s === 'wrong' ? 'all' : 'wrong'))
              }
              title="Clicca per filtrare le risposte sbagliate"
            >
              <XCircle size={14} /> Sbagliate: {summary.wrong}
            </button>

            <button
              className="summary-pill unanswered clickable"
              onClick={() =>
                setStatusFilter((s) => (s === 'unanswered' ? 'all' : 'unanswered'))
              }
              title="Clicca per filtrare le domande non ancora risposte"
            >
              <Circle size={13} /> Non risposte: {summary.unanswered}
            </button>

            {summary.accuracy !== null && (
              <span className="summary-pill accuracy">
                Precisione: {summary.accuracy}%
              </span>
            )}

            {summary.withNotes > 0 && (
              <button
                className="summary-pill clickable"
                style={{
                  color: '#fde68a',
                  background: 'rgba(245, 158, 11, 0.14)',
                  borderColor: 'rgba(245, 158, 11, 0.35)',
                }}
                onClick={() =>
                  setStatusFilter((s) => (s === 'notes' ? 'all' : 'notes'))
                }
                title="Clicca per filtrare le domande con note"
              >
                <StickyNote size={13} /> Note: {summary.withNotes}
              </button>
            )}
          </div>
        </div>

        <div className="summary-progress" title="Verde: giuste · Rosso: sbagliate · Grigio: non risposte">
          <div className="summary-seg-correct" style={{ width: `${summary.correctPct}%` }} />
          <div className="summary-seg-wrong" style={{ width: `${summary.wrongPct}%` }} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          Nessun quiz trovato con i filtri selezionati. Prova a cambiare filtro o clicca di nuovo sulla pillola attiva!
        </div>
      ) : (
        <div className="quiz-list">
          {filtered.map((quiz, idx) => {
            const cat = getCatMeta(quiz.category);
            const chosen = selectedOptions[quiz.id];
            const isAnswered = quiz.type === 'calc'
              ? Boolean(revealedCalc[quiz.id])
              : Boolean(chosen);
            const isCorrect = quiz.type === 'calc'
              ? revealedCalc[quiz.id] === 'graded-correct'
              : chosen === quiz.answer;
            const isWrong = quiz.type === 'calc'
              ? revealedCalc[quiz.id] === 'graded-wrong'
              : Boolean(chosen) && chosen !== quiz.answer;

            const savedStatus = quizResults[quiz.id];
            const noteText = sessionNotes[quiz.id] || '';
            const hasNote = noteText.trim().length > 0;
            const isNoteOpen = Boolean(openNotes[quiz.id]);

            return (
              <div
                key={quiz.id}
                className={`quiz-card ${
                  isCorrect ? 'status-correct' : isWrong ? 'status-wrong' : ''
                }`}
              >
                <div className="quiz-header">
                  <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="badge badge-neutral">#{idx + 1}</span>
                    <span
                      className="badge"
                      style={{ background: cat.bg, color: cat.color }}
                    >
                      {cat.shortLabel}
                    </span>
                    <span className="badge badge-exam">
                      Esame {quiz.exam} · {quiz.questionRef}
                    </span>
                    <span className="badge badge-neutral">
                      {quiz.type === 'boolean'
                        ? 'Sì / No'
                        : quiz.type === 'mcq'
                          ? 'Scelta Multipla'
                          : 'Calcolo / Codice'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button
                      className={`note-toggle-btn ${hasNote ? 'has-note' : ''}`}
                      onClick={() => toggleNote(quiz.id)}
                      title="Appunto personale valido per questa sessione"
                    >
                      {isNoteOpen ? (
                        <>
                          <EyeOff size={13} /> Nascondi nota
                        </>
                      ) : hasNote ? (
                        <>
                          <span className="note-dot" />
                          <StickyNote size={13} /> Mostra nota
                        </>
                      ) : (
                        <>
                          <StickyNote size={13} /> Aggiungi nota
                        </>
                      )}
                    </button>

                    {savedStatus === 'correct' && (
                      <span style={{ color: '#10b981', fontSize: '0.78rem', fontWeight: 700 }}>
                        ✓ Giusta
                      </span>
                    )}
                    {savedStatus === 'wrong' && (
                      <span style={{ color: '#f87171', fontSize: '0.78rem', fontWeight: 700 }}>
                        ✗ Sbagliata
                      </span>
                    )}
                    {isAnswered && (
                      <button
                        className="btn-ghost"
                        style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                        onClick={() => handleRetryCard(quiz.id)}
                      >
                        <RotateCcw size={13} /> Riprova
                      </button>
                    )}
                  </div>
                </div>

                <div className="quiz-question">
                  <FormattedText text={quiz.question} />
                </div>

                {quiz.code && <pre className="code-block">{quiz.code}</pre>}

                {quiz.type !== 'calc' ? (
                  <div
                    className={`options-grid ${
                      quiz.type === 'mcq' ? 'vertical' : ''
                    }`}
                  >
                    {quiz.options.map((opt) => {
                      let cls = 'option-btn';
                      if (chosen) {
                        if (opt === quiz.answer) cls += ' correct';
                        else if (opt === chosen) cls += ' wrong';
                      }
                      return (
                        <button
                          key={opt}
                          className={cls}
                          disabled={Boolean(chosen)}
                          onClick={() => handleSelectOption(quiz, opt)}
                        >
                          <span>
                            <FormattedText text={opt} />
                          </span>
                          {chosen && opt === quiz.answer && <CheckCircle2 size={17} />}
                          {chosen && opt === chosen && opt !== quiz.answer && <XCircle size={17} />}
                        </button>
                      );
                    })}
                  </div>
                ) : !revealedCalc[quiz.id] ? (
                  <button
                    className="btn-primary"
                    onClick={() =>
                      setRevealedCalc((prev) => ({ ...prev, [quiz.id]: 'shown' }))
                    }
                  >
                    <Eye size={16} /> Mostra Risposta e Giustificazione
                  </button>
                ) : null}

                {isNoteOpen && (
                  <div className="note-panel">
                    <div className="note-panel-header">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <StickyNote size={14} /> Nota di sessione (torna nascosta quando cambi vista)
                      </span>
                      {hasNote && (
                        <button
                          className="btn-ghost"
                          style={{ padding: '2px 7px', fontSize: '0.72rem' }}
                          onClick={() => onSaveNote(quiz.id, '')}
                        >
                          <Trash2 size={12} /> Cancella
                        </button>
                      )}
                    </div>
                    <textarea
                      className="note-textarea"
                      placeholder="Scrivi qui un appunto o promemoria su questa domanda..."
                      value={noteText}
                      onChange={(e) => onSaveNote(quiz.id, e.target.value)}
                    />
                  </div>
                )}

                {isAnswered && (
                  <div
                    className={`justification-box ${
                      isCorrect ? 'correct' : isWrong ? 'wrong' : ''
                    }`}
                  >
                    <div className="justification-title">
                      <BookOpen size={14} />
                      {quiz.type === 'calc'
                        ? 'Soluzione & Giustificazione Passo-Passo'
                        : isCorrect
                          ? 'Corretto! Giustificazione'
                          : `Risposta corretta: ${quiz.answer} — Giustificazione`}
                    </div>

                    {quiz.type === 'calc' && (
                      <div className="calc-answer-banner">
                        Risultato: <FormattedText text={quiz.answer} />
                      </div>
                    )}

                    <div className="justification-text">
                      <FormattedText text={quiz.justification} />
                    </div>

                    {quiz.duplicateNote && (
                      <div className="dup-note">Nota doppioni: {quiz.duplicateNote}</div>
                    )}

                    {quiz.type === 'calc' && (
                      <div className="self-grade-row">
                        <button
                          className="btn-rate-known"
                          onClick={() => {
                            setPinnedInFilter((p) => ({ ...p, [quiz.id]: true }));
                            setRevealedCalc((p) => ({ ...p, [quiz.id]: 'graded-correct' }));
                            onRecordResult(quiz.id, 'correct');
                          }}
                        >
                          <CheckCircle2 size={15} /> L&rsquo;avevo risolto bene
                        </button>
                        <button
                          className="btn-rate-hard"
                          onClick={() => {
                            setPinnedInFilter((p) => ({ ...p, [quiz.id]: true }));
                            setRevealedCalc((p) => ({ ...p, [quiz.id]: 'graded-wrong' }));
                            onRecordResult(quiz.id, 'wrong');
                          }}
                        >
                          <XCircle size={15} /> Sbagliato — segna da ripassare
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
