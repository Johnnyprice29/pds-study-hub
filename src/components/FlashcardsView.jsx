import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
export default function FlashcardsView({
  categories,
  flashcards,
  fcStatus,
  onRate,
  initialCategory = 'all',
}) {
  const getCatMeta = (id) => categories.find((c) => c.id === id) || categories[0];
  const tags = useMemo(() => ['Tutti', ...Array.from(new Set(flashcards.map((f) => f.tag)))], [flashcards]);
  const [category, setCategory] = useState(initialCategory);
  const [tag, setTag] = useState('Tutti');
  const [onlyReview, setOnlyReview] = useState(false);
  const [search, setSearch] = useState('');
  const [orderSeed, setOrderSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
    setTag('Tutti');
    setIndex(0);
    setFlipped(false);
  }, [initialCategory, categories]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = flashcards.filter((card) => {
      if (category !== 'all' && card.category !== category) return false;
      if (tag !== 'Tutti' && card.tag !== tag) return false;
      if (onlyReview && fcStatus[card.id] === 'known') return false;
      if (q) {
        const hay = `${card.front} ${card.back} ${card.formula || ''} ${card.trap || ''} ${card.examRef}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (orderSeed > 0) {
      list = [...list];
      for (let i = list.length - 1; i > 0; i -= 1) {
        const j = Math.floor(((Math.sin(orderSeed * 9301 + i * 49297) + 1) / 2) * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [flashcards, category, tag, onlyReview, search, orderSeed, fcStatus]);

  const safeIndex = filtered.length > 0 ? Math.min(index, filtered.length - 1) : 0;
  const current = filtered[safeIndex];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (!current) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setFlipped(false);
        setIndex((i) => (i + 1) % filtered.length);
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setIndex((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === '1') {
        onRate(current.id, 'review');
        setFlipped(false);
        setIndex((i) => (i + 1) % filtered.length);
      } else if (e.key === '2') {
        onRate(current.id, 'known');
        setFlipped(false);
        setIndex((i) => (i + 1) % filtered.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [current, filtered.length, onRate]);

  const goNext = () => {
    if (filtered.length === 0) return;
    setFlipped(false);
    setIndex((safeIndex + 1) % filtered.length);
  };

  const goPrev = () => {
    if (filtered.length === 0) return;
    setFlipped(false);
    setIndex((safeIndex - 1 + filtered.length) % filtered.length);
  };

  const handleRate = (status) => {
    if (!current) return;
    onRate(current.id, status);
    if (filtered.length > 1) {
      setFlipped(false);
      setIndex((safeIndex + 1) % filtered.length);
    }
  };

  const catMeta = current ? getCatMeta(current.category) : null;

  return (
    <div>
      <div className="filter-panel">
        <div className="pill-row">
          <button
            className={`cat-pill ${category === 'all' ? 'active' : ''}`}
            onClick={() => {
              setCategory('all');
              setIndex(0);
              setFlipped(false);
            }}
          >
            Tutte ({flashcards.length})
          </button>
          {categories.map((c) => {
            const count = flashcards.filter((f) => f.category === c.id).length;
            return (
              <button
                key={c.id}
                className={`cat-pill ${category === c.id ? 'active' : ''}`}
                style={
                  category === c.id
                    ? { background: c.color, borderColor: c.color }
                    : undefined
                }
                onClick={() => {
                  setCategory(c.id);
                  setIndex(0);
                  setFlipped(false);
                }}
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
              placeholder="Cerca formula, concetto, OS161, RAID, TLB..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setIndex(0);
                setFlipped(false);
              }}
            />
          </div>

          <select
            className="select-input"
            value={tag}
            onChange={(e) => {
              setTag(e.target.value);
              setIndex(0);
              setFlipped(false);
            }}
          >
            {tags.map((t) => (
              <option key={t} value={t}>
                Tipo: {t}
              </option>
            ))}
          </select>

          <button
            className={`btn-secondary ${onlyReview ? 'active' : ''}`}
            style={
              onlyReview
                ? { borderColor: '#f59e0b', background: 'rgba(245, 158, 11, 0.16)', color: '#fde68a' }
                : undefined
            }
            onClick={() => {
              setOnlyReview((v) => !v);
              setIndex(0);
              setFlipped(false);
            }}
          >
            <RotateCcw size={15} />
            Solo da ripassare
          </button>

          <button
            className="btn-secondary"
            onClick={() => {
              setOrderSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
          >
            <Shuffle size={15} />
            Mescola
          </button>
        </div>
      </div>

      {!current ? (
        <div className="empty-state">
          <p style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 8 }}>
            Nessuna flashcard trovata con questi filtri!
          </p>
          <p style={{ fontSize: '0.88rem' }}>
            Se hai attivato &ldquo;Solo da ripassare&rdquo;, significa che le hai già segnate tutte come imparate.
          </p>
        </div>
      ) : (
        <div className="fc-stage">
          <div className="fc-progress-row">
            <span>
              Carta <strong>{safeIndex + 1}</strong> di <strong>{filtered.length}</strong>
            </span>
            <span>
              Stato:{' '}
              {fcStatus[current.id] === 'known' ? (
                <strong style={{ color: '#10b981' }}>Imparata</strong>
              ) : fcStatus[current.id] === 'review' ? (
                <strong style={{ color: '#f59e0b' }}>Da ripassare</strong>
              ) : (
                <span>Nuova</span>
              )}
            </span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${((safeIndex + 1) / filtered.length) * 100}%` }}
            />
          </div>

          <div className="fc-card-wrapper">
            <div
              className={`fc-card ${flipped ? 'flipped' : ''}`}
              onClick={() => setFlipped((f) => !f)}
            >
              {/* FRONT */}
              <div className="fc-face fc-front">
                <div className="fc-meta">
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span
                      className="badge"
                      style={{ background: catMeta.bg, color: catMeta.color }}
                    >
                      {catMeta.shortLabel}
                    </span>
                    <span className="badge badge-neutral">{current.tag}</span>
                  </div>
                  <span className="badge badge-exam">Esami: {current.examRef}</span>
                </div>

                <div className="fc-question">{current.front}</div>

                <div className="fc-hint-footer">
                  <span>Clicca sulla carta o premi Spazio per girare</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Sparkles size={14} /> Mostra risposta
                  </span>
                </div>
              </div>

              {/* BACK */}
              <div className="fc-face fc-back">
                <div className="fc-meta">
                  <span
                    className="badge"
                    style={{ background: catMeta.bg, color: catMeta.color }}
                  >
                    Risposta &amp; Spiegazione
                  </span>
                  <span className="badge badge-exam">{current.examRef}</span>
                </div>

                <div>
                  <div className="fc-answer-text">{current.back}</div>

                  {current.formula && (
                    <div className="formula-box">{current.formula}</div>
                  )}

                  {current.trap && (
                    <div className="trap-box">
                      <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>
                        <strong>Tranello d&rsquo;esame:</strong> {current.trap}
                      </span>
                    </div>
                  )}
                </div>

                <div className="fc-hint-footer">
                  <span>Tasti rapidi: [1] Da ripassare · [2] Lo so · [←/→] Naviga</span>
                  <span>Clicca per tornare al fronte</span>
                </div>
              </div>
            </div>
          </div>

          <div className="fc-actions">
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-secondary" onClick={goPrev}>
                <ChevronLeft size={17} /> Prec
              </button>
              <button className="btn-secondary" onClick={() => setFlipped((f) => !f)}>
                Gira carta
              </button>
              <button className="btn-secondary" onClick={goNext}>
                Succ <ChevronRight size={17} />
              </button>
            </div>

            <div className="rate-group">
              <button className="btn-rate-hard" onClick={() => handleRate('review')}>
                <RotateCcw size={16} /> Da ripassare (1)
              </button>
              <button className="btn-rate-known" onClick={() => handleRate('known')}>
                <CheckCircle2 size={16} /> Lo so (2)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
