import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SeoHead, JsonLD } from '../components/Seo';
import { METIERS, CATEGORIES } from '../data/tools';

const STATS = [
  { val: '10', label: 'métiers couverts', icon: '💼' },
  { val: '30+', label: 'logiciels testés', icon: '🔬' },
  { val: '100%', label: 'indépendant', icon: '🛡️' },
  { val: '2026', label: 'mis à jour', icon: '📅' },
];

export default function Home() {
  const proLibs = METIERS.filter(m => m.category === 'professions-liberales');
  const events = METIERS.filter(m => m.category === 'evenementiel');

  const faqs = [
    { q: "Quel est le meilleur logiciel pour ostéopathe en 2026 ?", a: "Milou est notre recommandation principale pour les ostéopathes débutants et cabinets solo, grâce à son interface intuitive et son hébergement HDS certifié." },
    { q: "Quel logiciel pour wedding planner en France ?", a: "EventSuite est notre choix N°1 pour les wedding planners en 2026 : CRM couples, devis en 3 clics, contrats avec signature électronique et portail client dédié." },
    { q: "Ces comparatifs sont-ils vraiment indépendants ?", a: "Oui. Nous testons chaque logiciel indépendamment. Certains liens sont affiliés (clairement signalés), mais nos notes et classements ne sont jamais influencés par des partenariats commerciaux." },
    { q: "Comment choisir son logiciel de gestion ?", a: "Commencez par identifier vos 2-3 priorités (agenda, facturation, dossier client), définissez votre budget, puis testez 2-3 solutions sur une semaine chacune. Notre quiz vous guide en 90 secondes." },
  ];

  return (
    <>
      <SeoHead
        title="Comparatif Logiciels de Gestion par Métier — ComparatifCabinet.fr 2026"
        description="Comparez les meilleurs logiciels de gestion pour professionnels libéraux et prestataires événementiels. Ostéopathe, kiné, wedding planner, DJ… Quiz personnalisé gratuit."
        slug=""
      />
      <JsonLD
        page={{ title: "Comparatif logiciels de gestion 2026", description: "Comparateur indépendant de logiciels pour professionnels libéraux et événementiels", slug: "" }}
        faqs={faqs}
        breadcrumbs={[{ name: "Accueil", url: "/" }]}
      />

      <Navbar />

      {/* ── HERO SOMBRE ── */}
      <div style={{
        background: 'var(--dark-bg)',
        padding: '80px 32px 72px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, opacity: .04,
          backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px', pointerEvents: 'none',
        }} />
        {/* Glow */}
        <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,86,219,.2), transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1120, margin: '0 auto', position: 'relative' }}>
          <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
            <div className="badge badge-dark" style={{ marginBottom: 22 }}>
              📊 Comparatifs indépendants — Mis à jour mai 2026
            </div>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 58px)',
              color: 'var(--dark-text)',
              marginBottom: 20,
            }}>
              Le logiciel de gestion<br />
              <span style={{ color: '#818cf8' }}>parfait pour votre métier</span>
            </h1>
            <p style={{ fontSize: 17, color: 'var(--dark-text2)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.75 }}>
              Ostéopathe, kinésithérapeute, wedding planner, DJ… Nos comparatifs honnêtes vous font gagner des heures de recherche.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 52 }}>
              <Link href="/quiz" className="btn btn-primary btn-lg">
                🎯 Trouver mon logiciel — Quiz gratuit
              </Link>
              <a href="#comparatifs" className="btn btn-ghost-dark btn-lg">
                Voir les comparatifs ↓
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
              {STATS.map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 10, marginBottom: 3 }}>{s.icon}</div>
                  <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--dark-text)' }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: 'var(--dark-text2)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── PROFESSIONS LIBÉRALES ── */}
      <section id="comparatifs" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ marginBottom: 36 }}>
            <div className="badge badge-blue" style={{ marginBottom: 12 }}>💼 Professions libérales</div>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 34px)', marginBottom: 8 }}>Santé, bien-être & artisans</h2>
            <p style={{ fontSize: 14, color: 'var(--text2)', maxWidth: 500 }}>
              Logiciels spécialisés avec agenda, dossier patient HDS, facturation et prise de RDV en ligne.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
            {proLibs.map(m => (
              <Link key={m.slug} href={`/meilleur-logiciel-${m.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                    background: m.color === 'blue' ? 'var(--accent-light)' : m.color === 'green' ? 'var(--green-light)' : m.color === 'orange' ? 'var(--orange-light)' : 'var(--surface2)',
                  }}>{m.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{m.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)' }}>{m.detail}</div>
                  </div>
                  <span style={{ color: 'var(--text4)', fontSize: 14 }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ÉVÉNEMENTIEL ── */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ marginBottom: 36 }}>
            <div className="badge badge-rose" style={{ marginBottom: 12 }}>💍 Événementiel & Mariage</div>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 34px)', marginBottom: 8 }}>Wedding planners, DJ & traiteurs</h2>
            <p style={{ fontSize: 14, color: 'var(--text2)', maxWidth: 500 }}>
              CRM clients, devis automatisés, contrats avec signature électronique et portail client dédié.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
            {events.map(m => (
              <Link key={m.slug} href={`/meilleur-logiciel-${m.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                    background: m.color === 'rose' ? 'var(--rose-light)' : m.color === 'orange' ? 'var(--orange-light)' : 'var(--surface2)',
                  }}>{m.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{m.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)' }}>{m.detail}</div>
                  </div>
                  <span style={{ color: 'var(--text4)', fontSize: 14 }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUIZ CTA ── */}
      <section style={{ background: '#fff' }}>
        <div className="container">
          <div className="cta-banner">
            <div style={{ fontSize: 40, marginBottom: 14 }}>🎯</div>
            <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 32px)', color: '#fff', marginBottom: 12 }}>
              Vous ne savez pas lequel choisir ?
            </h2>
            <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 15, maxWidth: 440, margin: '0 auto 28px', lineHeight: 1.75 }}>
              5 questions · 90 secondes · Recommandation personnalisée adaptée à votre métier et votre budget
            </p>
            <Link href="/quiz" className="btn btn-white btn-lg">Démarrer le quiz gratuit →</Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: 'clamp(20px, 3vw, 30px)', marginBottom: 8 }}>Comment ça marche</h2>
            <p style={{ color: 'var(--text2)', fontSize: 14 }}>Trouvez le bon logiciel en 3 étapes</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { n: '01', title: 'Choisissez votre métier', desc: 'Chaque profession a ses contraintes : HDS pour la santé, consentements pour les tatoueurs, portail client pour les wedding planners.' },
              { n: '02', title: 'Répondez à 5 questions', desc: 'Budget, taille de l\'équipe, priorités. Notre quiz prend 90 secondes et s\'adapte à votre contexte réel.' },
              { n: '03', title: 'Obtenez votre recommandation', desc: 'Le logiciel le mieux adapté à votre situation, avec comparatif détaillé et lien vers l\'essai gratuit.' },
            ].map(s => (
              <div key={s.n} style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 22, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 800, fontSize: 12, marginBottom: 14 }}>{s.n}</div>
                <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 7 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: '#fff' }}>
        <div className="container-sm">
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 30px)', marginBottom: 28, textAlign: 'center' }}>Questions fréquentes</h2>
          {faqs.map((f, i) => (
            <div key={i} className="faq-item">
              <div className="faq-q">{f.q}</div>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
