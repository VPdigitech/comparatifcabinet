// pages/blog/index.jsx
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { SeoHead } from '../../components/Seo';

export const ARTICLES = [
  {
    slug: "guide-logiciel-wedding-planner-2026",
    title: "Guide complet : choisir son logiciel de wedding planner en 2026",
    desc: "CRM, contrats, portail client, facturation électronique... tout ce qu'un wedding planner doit savoir avant de choisir son logiciel de gestion.",
    category: "Wedding Planner",
    icon: "💍",
    readTime: "8 min",
    date: "15 mai 2026",
    color: "rose",
  },
  {
    slug: "guide-logiciel-osteopathe-2026",
    title: "Comment choisir son logiciel ostéopathe : le guide complet 2026",
    desc: "HDS, agenda en ligne, facturation... Tout ce qu'un ostéopathe doit vérifier avant de souscrire à un logiciel de gestion de cabinet.",
    category: "Ostéopathe",
    icon: "🦴",
    readTime: "7 min",
    date: "10 mai 2026",
    color: "blue",
  },
  {
    slug: "facturation-electronique-2026-guide",
    title: "Facturation électronique 2026 : ce que chaque professionnel doit savoir",
    desc: "Obligation dès septembre 2026 pour les TPE/PME. Qui est concerné, quels logiciels sont conformes, et comment anticiper cette transition.",
    category: "Juridique & Fiscal",
    icon: "📋",
    readTime: "6 min",
    date: "5 mai 2026",
    color: "orange",
  },
];

const COLOR_MAP = {
  rose: { bg: 'var(--rose-light)', color: 'var(--rose)' },
  blue: { bg: 'var(--accent-light)', color: 'var(--accent)' },
  green: { bg: 'var(--green-light)', color: 'var(--green)' },
  orange: { bg: 'var(--orange-light)', color: 'var(--orange)' },
};

export default function BlogIndex() {
  return (
    <>
      <SeoHead
        title="Blog — Guides et conseils pour professionnels libéraux — ComparatifCabinet.fr"
        description="Guides pratiques, comparatifs et actualités pour les professionnels libéraux et prestataires événementiels : logiciels, facturation électronique 2026, gestion de cabinet."
        slug="blog"
      />
      <Navbar />

      <div style={{ background: 'var(--dark-bg)', padding: '56px 32px 48px' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <div className="badge badge-dark" style={{ marginBottom: 16 }}>📝 Blog & Guides</div>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 42px)', color: 'var(--dark-text)', marginBottom: 12 }}>
            Guides pour professionnels
          </h1>
          <p style={{ color: 'var(--dark-text2)', fontSize: 15 }}>
            Conseils pratiques, actualités réglementaires et comparatifs pour vous aider à gérer votre cabinet.
          </p>
        </div>
      </div>

      <div style={{ background: '#fff', padding: '48px 32px' }}>
        <div className="container-sm">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {ARTICLES.map(a => {
              const c = COLOR_MAP[a.color] || COLOR_MAP.blue;
              return (
                <Link key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: '26px 30px', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                      {a.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
                        <span style={{ background: c.bg, color: c.color, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 5, textTransform: 'uppercase', letterSpacing: '.05em' }}>{a.category}</span>
                        <span style={{ fontSize: 12, color: 'var(--text3)' }}>{a.date} · {a.readTime} de lecture</span>
                      </div>
                      <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 17, fontWeight: 700, color: 'var(--text)', marginBottom: 8, lineHeight: 1.3 }}>{a.title}</h2>
                      <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.65 }}>{a.desc}</p>
                    </div>
                    <span style={{ color: 'var(--text4)', fontSize: 16, flexShrink: 0 }}>→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
