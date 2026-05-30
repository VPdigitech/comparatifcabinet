// pages/quiz.jsx
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SeoHead } from '../components/Seo';
import Quiz from '../components/Quiz';

export default function QuizPage() {
  return (
    <>
      <SeoHead
        title="Quiz — Quel logiciel de gestion pour votre métier ? — ComparatifCabinet.fr"
        description="Répondez à 5 questions et trouvez le logiciel de gestion parfait pour votre métier libéral ou événementiel. Gratuit, sans inscription."
        slug="quiz"
      />
      <Navbar />

      {/* Dark hero */}
      <div style={{ background: 'var(--dark-bg)', padding: '64px 32px 56px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div className="badge badge-dark" style={{ marginBottom: 16 }}>🎯 Quiz personnalisé gratuit</div>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 44px)', color: 'var(--dark-text)', marginBottom: 12 }}>
            Quel logiciel de gestion pour votre métier ?
          </h1>
          <p style={{ color: 'var(--dark-text2)', fontSize: 15 }}>5 questions · 90 secondes · Recommandation immédiate</p>
        </div>
      </div>

      <div style={{ background: '#fff', padding: '48px 32px', minHeight: '50vh' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <Quiz />
        </div>
      </div>

      <Footer />
    </>
  );
}
