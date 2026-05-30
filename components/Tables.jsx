import Link from 'next/link';
import { FEATURES_LABELS, METIERS, PAGES_CONFIG } from '../data/tools';

// ── Stars ──
function Stars({ rating }) {
  const full = Math.floor(rating / 2);
  const half = (rating / 2 - full) >= 0.5;
  return (
    <span style={{ color: '#f59e0b', fontSize: 12 }}>
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

// ── RankingTable ──
export function RankingTable({ tools }) {
  return (
    <div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Logiciel</th>
              <th>Note</th>
              <th>Prix</th>
              <th>Idéal pour</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {tools.map((tool, i) => (
              <tr key={tool.slug}>
                <td>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 26, height: 26, borderRadius: 7,
                    background: i === 0 ? 'var(--accent)' : 'var(--surface2)',
                    color: i === 0 ? '#fff' : 'var(--text3)',
                    fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 12,
                  }}>{i + 1}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{tool.logo}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        {tool.name}
                        {i === 0 && <span style={{ background: 'var(--accent-light)', color: 'var(--accent)', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 4, textTransform: 'uppercase' }}>Meilleur choix</span>}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{tool.tagline}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <Stars rating={tool.rating} />
                  <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 800, fontSize: 14, color: 'var(--text)', marginTop: 2 }}>
                    {tool.rating}<span style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 400 }}>/10</span>
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{tool.price}</td>
                <td style={{ fontSize: 12, color: 'var(--text2)' }}>{tool.idealFor}</td>
                <td>
                  <a href={tool.url} target="_blank" rel="noopener noreferrer"
                    className={`btn ${i === 0 ? 'btn-primary' : 'btn-outline'} btn-sm`}>
                    Voir →
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 10, textAlign: 'center' }}>
        * Liens d&apos;affiliation — classement indépendant. Mis à jour mai 2026.
      </p>
    </div>
  );
}

// ── ComparisonTable ──
export function ComparisonTable({ tools }) {
  if (!tools || tools.length < 2) return null;
  const featureKeys = [...new Set(tools.flatMap(t => Object.keys(t.features || {})))];

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Fonctionnalité</th>
            {tools.map(t => (
              <th key={t.slug} style={{ textAlign: 'center' }}>
                {t.logo} {t.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {featureKeys.map(key => {
            const scores = tools.map(t => (t.features || {})[key] || 0);
            const max = Math.max(...scores);
            return (
              <tr key={key}>
                <td style={{ fontWeight: 500, color: 'var(--text)' }}>
                  {FEATURES_LABELS[key] || key}
                </td>
                {scores.map((score, i) => (
                  <td key={i} style={{ minWidth: 140 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <div style={{ flex: 1, height: 4, background: 'var(--surface2)', borderRadius: 100, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', borderRadius: 100,
                          width: `${score * 10}%`,
                          background: score === max ? 'var(--green)' : 'var(--accent)',
                          opacity: score === max ? 1 : 0.5,
                        }} />
                      </div>
                      <span style={{
                        fontSize: 12, fontWeight: score === max ? 700 : 400,
                        color: score === max ? 'var(--green)' : 'var(--text2)',
                        minWidth: 28,
                      }}>
                        {score}{score === max ? ' ✓' : ''}
                      </span>
                    </div>
                  </td>
                ))}
              </tr>
            );
          })}
          <tr style={{ background: 'var(--surface2)' }}>
            <td style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 800 }}>Score global</td>
            {tools.map(t => (
              <td key={t.slug}>
                <span style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 17, fontWeight: 800, color: 'var(--accent)' }}>{t.rating}</span>
                <span style={{ fontSize: 11, color: 'var(--text3)' }}>/10</span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// ── RelatedPages ──
export function RelatedPages({ currentSlug }) {
  const related = PAGES_CONFIG.filter(p => p.slug !== currentSlug).slice(0, 4);
  return (
    <section style={{ padding: '48px 0' }}>
      <div className="container">
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 16 }}>
          Comparatifs similaires
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 12 }}>
          {related.map(page => {
            const metier = METIERS.find(m => m.slug === page.metier);
            return (
              <Link key={page.slug} href={`/${page.slug}`} className="related-card">
                <span style={{ fontSize: 20 }}>{metier?.icon || '📊'}</span>
                <div>
                  <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
                    {metier?.label || page.metier}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>
                    {page.cluster === 'bestof' ? 'Comparatif complet' : page.cluster === 'vs' ? 'Comparatif VS' : 'Alternatives'}
                  </div>
                </div>
                <span style={{ marginLeft: 'auto', color: 'var(--text4)', fontSize: 13 }}>→</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
