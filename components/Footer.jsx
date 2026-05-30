import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 44, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 17, fontWeight: 800, marginBottom: 10 }}>
              Comparatif<span style={{ color: 'var(--accent)' }}>Cabinet</span>.fr
            </div>
            <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 200 }}>
              Comparateur indépendant de logiciels de gestion pour professionnels libéraux et prestataires événementiels.
            </p>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 10 }}>
              🔒 Liens affiliés signalés · Classements indépendants
            </div>
          </div>

          <div>
            <div className="footer-col-title">Professions libérales</div>
            {[
              { href: '/meilleur-logiciel-osteopathe', label: '🦴 Ostéopathe' },
              { href: '/meilleur-logiciel-kinesitherapeute', label: '💪 Kinésithérapeute' },
              { href: '/meilleur-logiciel-tatoueur', label: '✍️ Tatoueur / Barbier' },
              { href: '/meilleur-logiciel-coach-sportif', label: '🏋️ Coach Sportif' },
              { href: '/meilleur-logiciel-veterinaire', label: '🐾 Vétérinaire / NAC' },
              { href: '/meilleur-logiciel-photographe', label: '📷 Photographe' },
            ].map(l => <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>)}
          </div>

          <div>
            <div className="footer-col-title">Événementiel & Mariage</div>
            {[
              { href: '/meilleur-logiciel-wedding-planner', label: '💍 Wedding Planner' },
              { href: '/meilleur-logiciel-dj-evenementiel', label: '🎧 DJ & Animateur' },
              { href: '/meilleur-logiciel-traiteur', label: '🍽️ Traiteur & Chef' },
              { href: '/meilleur-logiciel-photographe-mariage', label: '📸 Photo Mariage' },
            ].map(l => <Link key={l.href} href={l.href} className="footer-link">{l.label}</Link>)}
          </div>

          <div>
            <div className="footer-col-title">Guides & Outils</div>
            <Link href="/quiz" className="footer-link">🎯 Quiz — Trouver mon logiciel</Link>
            <Link href="/about" className="footer-link">Notre méthode de notation</Link>
            <Link href="/milou-vs-mdsl" className="footer-link">Milou vs MDSL</Link>
            <Link href="/eventsuite-vs-prestasyst" className="footer-link">EventSuite vs Prestasyst</Link>
            <Link href="/about" className="footer-link">Contact</Link>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--text3)' }}>© 2026 ComparatifCabinet.fr — Comparateur indépendant. Mis à jour en continu.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link href="/mentions-legales" style={{ fontSize: 12, color: 'var(--text3)' }}>Mentions légales</Link>
            <Link href="/confidentialite" style={{ fontSize: 12, color: 'var(--text3)' }}>Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
