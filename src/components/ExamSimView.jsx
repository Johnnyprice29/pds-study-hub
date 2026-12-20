import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EXAMS, getCategoryMeta } from '../data/categories.js';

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

function getMacroNum(questionRef) {
  const m = questionRef.match(/Domanda\s+(\d)/);
  return m ? Number(m[1]) : 9;
}

function compareSubRef(a, b) {
  return a.questionRef.localeCompare(b.questionRef, 'it', { numeric: true });
}

export default function ExamSimView({ quizzes, examBestScores, onSaveBestScore }) {
  const [selectedExam, setSelectedExam] = useState(null);
  const [immediateFeedback, setImmediateFeedback] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Per-exam-attempt answers: { [quizId]: optionString } for boolean/mcq
  const [answers, setAnswers] = useState({});
  // For calc questions: { [quizId]: 'shown' | 'correct' | 'wrong' }
  const [calcState, setCalcState] = useState({});

  // Group all exams -> macro questions 1..5 in exact PDF order
  const examsIndex = useMemo(() => {
    const map = {};
    EXAMS.forEach((date) => {
      const qs = quizzes.filter((q) => q.exam === date);
      const groupsMap = {};
      qs.forEach((q) => {
        const num = getMacroNum(q.questionRef);
        if (!groupsMap[num]) groupsMap[num] = [];
        groupsMap[num].push(q);
      });
      const groups = Object.keys(groupsMap)
        .map(Number)
        .sort((a, b) => a - b)
        .map((num) => {
          const items = groupsMap[num].sort(compareSubRef);
          const ptsPerItem = 3 / items.length;
          return { num, items, maxPoints: 3, ptsPerItem };
        });

      map[date] = {
        date,
        totalItems: qs.length,
        groups,
        maxScore: groups.length * 3,
      };
    });
    return map;
  }, [quizzes]);

  const activeExam = selectedExam ? examsIndex[selectedExam] : null;

  const startExam = (date) => {
    setSelectedExam(date);
    setSubmitted(false);
    setAnswers({});
    setCalcState({});
  };

  const resetAttempt = () => {
    setSubmitted(false);
    setAnswers({});
    setCalcState({});
  };

  // Compute score breakdown for activeExam
  const scoring = useMemo(() => {
    if (!activeExam) return null;
    let totalEarned = 0;
    let totalAnswered = 0;

    const groupBreakdown = activeExam.groups.map((g) => {
      let groupEarned = 0;
      let groupCorrectCount = 0;
      let groupAnsweredCount = 0;

      g.items.forEach((q) => {
        if (q.type === 'calc') {
          if (calcState[q.id] === 'correct') {
            groupEarned += g.ptsPerItem;
            groupCorrectCount += 1;
            groupAnsweredCount += 1;
          } else if (calcState[q.id] === 'wrong') {
            groupAnsweredCount += 1;
          }
        } else if (answers[q.id]) {
          groupAnsweredCount += 1;
          if (answers[q.id] === q.answer) {
            groupEarned += g.ptsPerItem;
            groupCorrectCount += 1;
          }
        }
      });

      totalEarned += groupEarned;
      totalAnswered += groupAnsweredCount;

      return {
        num: g.num,
        earned: groupEarned,
        maxPoints: g.maxPoints,
        correctCount: groupCorrectCount,
        totalCount: g.items.length,
        category: g.items[0]?.category,
      };
    });

    const normalized15 =
      activeExam.maxScore > 0 ? (totalEarned / activeExam.maxScore) * 15 : 0;

    return {
      totalEarned,
      normalized15,
      totalAnswered,
      totalItems: activeExam.totalItems,
      groupBreakdown,
    };
  }, [activeExam, answers, calcState]);

  const handleSubmitExam = () => {
    setSubmitted(true);
    if (activeExam && scoring) {
      onSaveBestScore(activeExam.date, Number(scoring.normalized15.toFixed(2)));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. EXAM PICKER GRID (ALL 11 EXAMS)
  if (!activeExam) {
    return (
      <div>
        <div className="filter-panel" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 4 }}>
                Simulazione Esami Ufficiali OS Internals (11 Appelli · 0–15 punti)
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#94a3b8' }}>
                Scegli un appello: troverai <strong>tutte e 5 le macro-domande (Domanda 1 → Domanda 5)</strong> nell&rsquo;esatto ordine del PDF ufficiale. Ogni macro-domanda vale <strong>3 punti</strong> (totale <strong>15 punti</strong>, soglia sufficienza 7.5/15).
              </p>
            </div>
          </div>
        </div>

        <div className="cat-grid">
          {EXAMS.map((date, i) => {
            const info = examsIndex[date];
            const best = examBestScores[date];
            const passed = best !== undefined && best >= 7.5;

            return (
              <div key={date} className="cat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-exam">
                    <Calendar size={12} /> Appello #{i + 1}
                  </span>
                  {best !== undefined ? (
                    <span
                      className="badge"
                      style={{
                        background: passed ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.16)',
                        color: passed ? '#6ee7b7' : '#fca5a5',
                      }}
                    >
                      Best: {best.toFixed(2)} / 15
                    </span>
                  ) : (
                    <span className="badge badge-neutral">Mai svolto</span>
                  )}
                </div>

                <h3>Esame {date}</h3>

                <div style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span>
                    Macro-domande: <strong style={{ color: '#e2e8f0' }}>{info.groups.length} / 5</strong> ({info.maxScore} pt)
                  </span>
                  <span>
                    Quesiti totali nell&rsquo;appello: <strong style={{ color: '#e2e8f0' }}>{info.totalItems}</strong>
                  </span>
                </div>

                <div className="pill-row" style={{ marginTop: 4 }}>
                  {info.groups.map((g) => {
                    const cat = getCategoryMeta(g.items[0]?.category);
                    return (
                      <span
                        key={g.num}
                        className="badge"
                        style={{ background: cat.bg, color: cat.color, fontSize: '0.7rem' }}
                      >
                        Q{g.num} · {cat.shortLabel}
                      </span>
                    );
                  })}
                </div>

                <div className="cat-card-actions" style={{ marginTop: 10 }}>
                  <button
                    className="btn-primary"
                    style={{ width: '100%' }}
                    onClick={() => startExam(date)}
                  >
                    <Play size={15} /> Avvia Simulazione {date}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. ACTIVE EXAM RUNNER (DOMANDA 1 -> 5 IN EXACT PDF ORDER)
  const passedNow = scoring.normalized15 >= 7.5;

  return (
    <div>
      <div className="sim-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn-secondary" onClick={() => setSelectedExam(null)}>
            <ArrowLeft size={15} /> Tutti gli 11 esami
          </button>
          <div>
            <strong style={{ fontSize: '1.05rem' }}>
              Esame Ufficiale {activeExam.date}
            </strong>
            <p style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
              Ordine PDF originale (Domanda 1 → 5 · 3 pt/domanda · {scoring.totalAnswered}/{scoring.totalItems} risposte)
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            className="btn-secondary"
            style={
              immediateFeedback
                ? { borderColor: '#10b981', color: '#6ee7b7', background: 'rgba(16,185,129,0.12)' }
                : undefined
            }
            onClick={() => setImmediateFeedback((v) => !v)}
          >
            {immediateFeedback ? 'Feedback: Immediato ✓' : 'Modalità: Correggi alla fine'}
          </button>

          <button className="btn-ghost" onClick={resetAttempt}>
            <RotateCcw size={14} /> Ricomincia
          </button>

          {!submitted && (
            <button className="btn-primary" onClick={handleSubmitExam}>
              <ClipboardCheck size={16} /> Consegna &amp; Voto (/15)
            </button>
          )}
        </div>
      </div>

      {/* FINAL SCORE CARD (0 - 15) */}
      {submitted && (
        <div className={`exam-score-card ${passedNow ? 'passed' : 'failed'}`}>
          <div className="exam-score-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Award size={32} color={passedNow ? '#10b981' : '#f87171'} />
              <div>
                <div style={{ fontSize: '0.82rem', color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                  Esito Simulazione — Esame {activeExam.date}
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: passedNow ? '#6ee7b7' : '#fca5a5' }}>
                  {scoring.normalized15.toFixed(2)} / 15.00 punti{' '}
                  <span style={{ fontSize: '0.95rem', marginLeft: 8 }}>
                    {passedNow ? '— SUPERATO ✓' : '— NON SUPERATO (soglia 7.5)'}
                  </span>
                </div>
              </div>
            </div>

            <button className="btn-secondary" onClick={resetAttempt}>
              <RotateCcw size={15} /> Ripeti Esame
            </button>
          </div>

          <div className="exam-breakdown-grid">
            {scoring.groupBreakdown.map((gb) => {
              const cat = getCategoryMeta(gb.category);
              return (
                <div key={gb.num} className="exam-breakdown-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong style={{ fontSize: '0.85rem' }}>Domanda {gb.num}</strong>
                    <span style={{ fontWeight: 700, color: gb.earned >= 1.5 ? '#6ee7b7' : '#fca5a5' }}>
                      {gb.earned.toFixed(2)} / 3.00
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: cat.color }}>{cat.shortLabel}</div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                    {gb.correctCount}/{gb.totalCount} quesiti corretti
                  </div>
                </div>
              );
            })}
          </div>
          <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: 10 }}>
            Suggerimento: per i quesiti di Calcolo/Codice, puoi aggiornare l&rsquo;autovalutazione qui sotto (&ldquo;Risolto bene&rdquo; / &ldquo;Sbagliato&rdquo;) e il voto /15 si aggiorna in tempo reale!
          </p>
        </div>
      )}

      {/* 5 MACRO-QUESTION SECTIONS IN EXACT PDF ORDER */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        {activeExam.groups.map((group) => {
          const cat = getCategoryMeta(group.items[0]?.category);
          const gb = scoring.groupBreakdown.find((x) => x.num === group.num);

          return (
            <section key={group.num} className="exam-macro-section">
              <div className="exam-macro-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span
                    className="badge"
                    style={{ background: cat.color, color: 'white', fontSize: '0.82rem', padding: '4px 12px' }}
                  >
                    Domanda {group.num}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>{cat.label}</span>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                    ({group.items.length} {group.items.length === 1 ? 'quesito' : 'quesiti'} · {group.ptsPerItem.toFixed(2)} pt ciascuno)
                  </span>
                </div>

                <span className="badge badge-neutral" style={{ fontSize: '0.82rem' }}>
                  {submitted || immediateFeedback
                    ? `${gb.earned.toFixed(2)} / 3.00 pt`
                    : 'Valore: 3.00 pt'}
                </span>
              </div>

              <div className="quiz-list">
                {group.items.map((quiz) => {
                  const chosen = answers[quiz.id];
                  const showCorrection =
                    submitted ||
                    (quiz.type === 'calc'
                      ? Boolean(calcState[quiz.id])
                      : immediateFeedback && Boolean(chosen));

                  const isCorrect =
                    quiz.type === 'calc'
                      ? calcState[quiz.id] === 'correct'
                      : showCorrection && chosen === quiz.answer;
                  const isWrong =
                    quiz.type === 'calc'
                      ? calcState[quiz.id] === 'wrong'
                      : showCorrection && Boolean(chosen) && chosen !== quiz.answer;

                  return (
                    <div
                      key={quiz.id}
                      className={`quiz-card ${
                        isCorrect ? 'status-correct' : isWrong ? 'status-wrong' : ''
                      }`}
                    >
                      <div className="quiz-header">
                        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', alignItems: 'center' }}>
                          <span className="badge badge-exam">{quiz.questionRef}</span>
                          <span className="badge badge-neutral">
                            {quiz.type === 'boolean'
                              ? 'Sì / No'
                              : quiz.type === 'mcq'
                                ? 'Scelta Multipla'
                                : 'Calcolo / Codice'}
                          </span>
                          <span className="badge badge-neutral">
                            {group.ptsPerItem.toFixed(2)} pt
                          </span>
                        </div>
                      </div>

                      <div className="quiz-question">
                        <FormattedText text={quiz.question} />
                      </div>

                      {quiz.code && <pre className="code-block">{quiz.code}</pre>}

                      {quiz.type !== 'calc' ? (
                        <div className={`options-grid ${quiz.type === 'mcq' ? 'vertical' : ''}`}>
                          {quiz.options.map((opt) => {
                            let cls = 'option-btn';
                            if (showCorrection) {
                              if (opt === quiz.answer) cls += ' correct';
                              else if (opt === chosen) cls += ' wrong';
                            } else if (opt === chosen) {
                              cls += ' selected-pending';
                            }

                            return (
                              <button
                                key={opt}
                                className={cls}
                                disabled={submitted || (immediateFeedback && Boolean(chosen))}
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [quiz.id]: opt }))
                                }
                              >
                                <span>
                                  <FormattedText text={opt} />
                                </span>
                                {showCorrection && opt === quiz.answer && <CheckCircle2 size={17} />}
                                {showCorrection && opt === chosen && opt !== quiz.answer && (
                                  <XCircle size={17} />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : !showCorrection ? (
                        <button
                          className="btn-secondary"
                          onClick={() =>
                            setCalcState((prev) => ({ ...prev, [quiz.id]: 'shown' }))
                          }
                        >
                          <Eye size={15} /> Mostra Soluzione &amp; Autovaluta ({group.ptsPerItem.toFixed(2)} pt)
                        </button>
                      ) : null}

                      {showCorrection && (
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
                                ? `Corretto (+${group.ptsPerItem.toFixed(2)} pt) — Giustificazione`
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

                          {quiz.type === 'calc' && (
                            <div className="self-grade-row">
                              <button
                                className="btn-rate-known"
                                style={
                                  calcState[quiz.id] === 'correct'
                                    ? { boxShadow: '0 0 0 2px #10b981' }
                                    : undefined
                                }
                                onClick={() => {
                                  setCalcState((p) => ({ ...p, [quiz.id]: 'correct' }));
                                  if (submitted) {
                                    // update saved best score if improved
                                    const delta = calcState[quiz.id] === 'correct' ? 0 : group.ptsPerItem;
                                    const next15 = ((scoring.totalEarned + delta) / activeExam.maxScore) * 15;
                                    onSaveBestScore(activeExam.date, Number(next15.toFixed(2)));
                                  }
                                }}
                              >
                                <CheckCircle2 size={15} /> Risolto bene (+{group.ptsPerItem.toFixed(2)} pt)
                              </button>
                              <button
                                className="btn-rate-hard"
                                style={
                                  calcState[quiz.id] === 'wrong'
                                    ? { boxShadow: '0 0 0 2px #f59e0b' }
                                    : undefined
                                }
                                onClick={() =>
                                  setCalcState((p) => ({ ...p, [quiz.id]: 'wrong' }))
                                }
                              >
                                <XCircle size={15} /> Sbagliato (0 pt)
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {!submitted && (
        <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center' }}>
          <button
            className="btn-primary"
            style={{ padding: '13px 28px', fontSize: '1rem' }}
            onClick={handleSubmitExam}
          >
            <ClipboardCheck size={18} /> Consegna Esame {activeExam.date} &amp; Calcola Voto (/15)
          </button>
        </div>
      )}
    </div>
  );
}
