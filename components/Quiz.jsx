import { useState } from 'react';
import { TOOLS } from '../data/tools';

const QUESTIONS = [
  {
    id: 'metier', emoji: '💼',
    question: 'Quel est votre métier ?',
    options: [
      { label: '🦴 Ostéopathe', value: 'osteopathe' },
      { label: '💪 Kinésithérapeute', value: 'kinesitherapeute' },
      { label: '✍️ Tatoueur / Barbier', value: 'tatoueur' },
      { label: '🏋️ Coach Sportif', value: 'coach-sportif' },
      { label: '🐾 Vétérinaire / NAC', value: 'veterinaire' },
      { label: '📷 Photographe', value: 'photographe' },
      { label: '💍 Wedding Planner', value: 'wedding-planner' },
      { label: '🎧 DJ & Animateur', value: 'dj-evenementiel' },
      { label: '🍽️ Traiteur & Chef', value: 'traiteur' },
      { label: '📸 Photographe Mariage', value: 'photographe-mariage' },
    ],
  },
  {
    id: 'taille', emoji: '👥',
    question: 'Vous travaillez comment ?',
    options: [
      { label: 'Solo — seul(e)', value: 'solo' },
      { label: 'Duo — 2 personnes', value: 'duo' },
      { label: 'Équipe — 3 à 5 personnes', value: 'equipe' },
      { label: 'Structure — 5+ personnes', value: 'structure' },
    ],
  },
  {
    id: 'budget', emoji: '💰',
    question: 'Quel est votre budget mensuel ?',
    options: [
      { label: '🆓 Gratuit uniquement', value: 'gratuit' },
      { label: '💶 Moins de 30€/mois', value: 'low' },
      { label: '💶 30€ à 80€/mois', value: 'mid' },
      { label: '💶 80€ et plus', value: 'high' },
    ],
  },
  {
    id: 'priorite', emoji: '🎯',
    question: 'Votre priorité absolue ?',
    options: [
      { label: '📅 Agenda / Planning', value: 'agenda' },
      { label: '💳 Facturation & paiements', value: 'facturation' },
      { label: '📋 Dossier client / patient', value: 'dossier' },
      { label: '📱 Application mobile', value: 'mobile' },
      { label: '🤝 Portail client / invités', value: 'portail' },
    ],
  },
  {
    id: 'niveau', emoji: '🖥️',
    question: 'Votre niveau technique ?',
    options: [
      { label: '😊 Débutant — je veux du simple', value: 'debutant' },
      { label: '👍 Intermédiaire', value: 'intermediaire' },
      { label: '🚀 Avancé — tout configurer', value: 'expert' },
    ],
  },
];

function getResult(answers) {
  const tools = TOOLS[answers.metier] || TOOLS['osteopathe'];
  const scored = tools.map(tool => {
    let score = tool.rating * 10;
    if (answers.budget === 'gratuit' && tool.priceValue === 0) score += 20;
    if (answers.budget === 'gratuit' && tool.priceValue > 0) score -= 25;
    if (answers.budget === 'low' && tool.priceValue <= 30) score += 10;
    if (answers.niveau === 'debutant') {
      const easy = ['milou', 'fresha', 'ordoclic', 'animalib', 'studio-ninja', 'pixieset', 'my-pt-hub'];
      if (easy.some(s => tool.slug.includes(s))) score += 12;
    }
    const f = tool.features || {};
    if (answers.priorite === 'agenda' && (f.agenda || 0) >= 9) score += 8;
    if (answers.priorite === 'mobile' && (f.mobile || 0) >= 9) score += 8;
    if (answers.priorite === 'facturation' && (f.facturation || 0) >= 9) score += 8;
    if (answers.priorite === 'portail' && (f.portailClient || 0) >= 9) score += 12;
    return { ...tool, finalScore: score };
  });
  return scored.sort((a, b) => b.finalScore - a.finalScore)[0];
}

export default function Quiz({ defaultMetier }) {
  const startIdx = defaultMetier ? 1 : 0;
  const [step, setStep] = useState(startIdx);
  const [answers, setAnswers] = useState(defaultMetier ? { metier: defaultMetier } : {});
  const [result, setResult] = useState(null);
  const [animating, setAnimating] = useState(false);

  function pick(value) {
    const q = QUESTIONS[step];
    const newAnswers = { ...answers, [q.id]: value };
    setAnswers(newAnswers);
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false);
      if (step < QUESTIONS.length - 1) {
        setStep(s => s + 1);
      } else {
        setResult(getResult(newAnswers));
      }
    }, 180);
  }

  function reset() {
    setStep(startIdx);
    setAnswers(defaultMetier ? { metier: defaultMetier } : {});
    setResult(null);
  }

  const progress = Math.round((step / QUESTIONS.length) * 100);
  const q = QUESTIONS[step];

  if (result) {
    return (
      <div className="result-card fade">
        <div style={{ fontSize: 44, marginBottom: 10 }}>🏆</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 8 }}>
          Recommandation personnalisée
        </div>
        <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 26, fontWeight: 800, marginBottom: 6 }}>{result.name}</div>
        <div style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 18 }}>{result.tagline}</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--surface2)', borderRadius: 8, padding: '7px 14px', marginBottom: 20 }}>
          <span style={{ color: '#f59e0b' }}>★★★★★</span>
          <strong>{result.rating}/10</strong>
          <span style={{ fontSize: 12, color: 'var(--text3)' }}>score global</span>
        </div>
        <div className="result-pros">
          {result.pros?.slice(0, 4).map((p, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 7, fontSize: 13 }}>
              <span style={{ color: 'var(--green)', fontWeight: 700, flexShrink: 0 }}>✓</span>
              <span style={{ color: 'var(--text)' }}>{p}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={result.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Essayer {result.name} gratuitement →
          </a>
          <button onClick={reset} className="btn btn-outline">Refaire le quiz</button>
        </div>
        <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 14 }}>
          🔗 Lien affilié — recommandation indépendante. Ne change pas votre prix.
        </p>
      </div>
    );
  }

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px 36px',
      boxShadow: 'var(--shadow)',
    }}>
      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 12, color: 'var(--text3)' }}>
        <span>Question {step + 1} sur {QUESTIONS.length}</span>
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{progress}% complété</span>
      </div>
      <div style={{ height: 4, background: 'var(--surface2)', borderRadius: 100, marginBottom: 28, overflow: 'hidden' }}>
        <div style={{ height: '100%', borderRadius: 100, background: 'var(--accent)', width: `${progress}%`, transition: 'width .3s ease' }} />
      </div>

      {/* Question */}
      <div style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(8px)' : 'none', transition: 'all .18s' }}>
        <div style={{ fontSize: 30, marginBottom: 8 }}>{q.emoji}</div>
        <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 19, fontWeight: 700, marginBottom: 20, color: 'var(--text)' }}>
          {q.question}
        </div>
        <div>
          {q.options.map(opt => (
            <button key={opt.value} className="quiz-opt" onClick={() => pick(opt.value)}>
              <span className="quiz-radio" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
