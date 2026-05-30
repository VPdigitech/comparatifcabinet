import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SeoHead, JsonLD } from '../components/Seo';
import { TOOLS, METIERS } from '../data/tools';

const FE_FAQS = [
  { q: "Qu'est-ce que la facturation électronique obligatoire 2026 ?", a: "À partir du 1er septembre 2026, toutes les entreprises françaises assujetties à la TVA doivent émettre et recevoir leurs factures sous format électronique structuré (via une Plateforme de Dématérialisation Partenaire ou le portail Chorus Pro). Cela concerne la quasi-totalité des professionnels libéraux et prestataires événementiels." },
  { q: "Qui est concerné par la facturation électronique dès septembre 2026 ?", a: "Les TPE et PME (moins de 250 salariés, CA < 50M€) doivent être en réception dès septembre 2026 et en émission dès le 1er septembre 2027. Attention : vérifiez votre situation exacte avec votre expert-comptable." },
  { q: "Mon logiciel actuel est-il conforme ?", a: "Vérifiez dans notre tableau ci-dessous. Si votre logiciel n'est pas conforme FE 2026, vous devrez soit attendre sa mise à jour, soit changer de solution avant septembre 2026." },
  { q: "Quelles sanctions si mon logiciel n'est pas conforme ?", a: "Les sanctions peuvent aller jusqu'à 15€ par facture non conforme, plafonnées à 15 000€ par an. Anticipez le changement dès maintenant pour éviter tout risque." },
  { q: "Un logiciel américain peut-il être conforme à la FE 2026 française ?", a: "Non. Les logiciels comme HoneyBook, TrueCoach, My PT Hub ou Acuity Scheduling ne sont pas et ne seront probablement pas conformes à la réglementation française de facturation électronique. Si vous êtes soumis à cette obligation, privilégiez un logiciel français." },
];

function FeBadge({ status }) {
  if (status === true) return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 6, background: '#dcfce7', color: '#15803d', fontSize: 12, fontWeight: 700 }}>
      ✅ Conforme FE 2026
    </span>
  );
  if (status === 'partial') return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 6, background: '#fef9c3', color: '#a16207', fontSize: 12, fontWeight: 700 }}>
      🔄 En cours d'intégration
    </span>
  );
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 6, background: '#fee2e2', color: '#b91c1c', fontSize: 12, fontWeight: 700 }}>
      ⚠️ Non conforme
    </span>
  );
}

export default function FacturationElectronique() {
  // Collect all tools across all metiers
  const allTools = Object.entries(TOOLS).flatMap(([metier, tools]) =>
    tools.map(t => ({ ...t, metier }))
  );
  // Deduplicate by slug base
  const seen = new Set();
  const uniqueTools = allTools.filter(t => {
    const key = t.name + t.url;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const conforme = uniqueTools.filter(t => t.fe2026 === true);
  const partial = uniqueTools.filter(t => t.fe2026 === 'partial');
  const nonConforme = uniqueTools.filter(t => t.fe2026 === false);

  return (
    <>
      <SeoHead
        title="Facturation Électronique 2026 : Quels Logiciels Sont Conformes ? — ComparatifCabinet.fr"
        description="Obligation de facturation électronique dès septembre 2026 : découvrez quels logiciels de gestion pour professionnels libéraux et prestataires événementiels sont conformes ou non."
        slug="facturation-electronique-2026"
      />
      <JsonLD
        page={{ title: "Facturation Électronique 2026 — Logiciels conformes", description: "Guide complet sur l'obligation de facturation électronique 2026 et les logiciels conformes pour professionnels libéraux.", slug: "facturation-electronique-2026" }}
        faqs={FE_FAQS}
        breadcrumbs={[{ name: 'Accueil', url: '/' }, { name: 'Facturation électronique 2026', url: '/facturation-electronique-2026/' }]}
      />

      <Navbar />

      {/* HERO SOMBRE */}
      <div style={{ background: 'var(--dark-bg)', padding: '64px 32px 56px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, left: '40%', width: 500, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(220,38,38,.15), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 780, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 12px', borderRadius: 100, background: 'rgba(220,38,38,.2)', color: '#fca5a5', border: '1px solid rgba(220,38,38,.3)', fontSize: 12, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 20 }}>
            🚨 Obligatoire dès septembre 2026
          </div>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 46px)', color: 'var(--dark-text)', marginBottom: 16 }}>
            Facturation électronique 2026 :<br />
            <span style={{ color: '#fca5a5' }}>votre logiciel est-il conforme ?</span>
          </h1>
          <p style={{ fontSize: 15, color: 'var(--dark-text2)', maxWidth: 580, lineHeight: 1.75, marginBottom: 28 }}>
            À partir du <strong style={{ color: 'var(--dark-text)' }}>1er septembre 2026</strong>, les entreprises françaises devront émettre et recevoir leurs factures en format électronique structuré. Nous avons vérifié la conformité de tous les logiciels de notre comparatif.
          </p>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[{ val: conforme.length, label: 'logiciels conformes', color: '#4ade80' }, { val: partial.length, label: 'en cours d\'intégration', color: '#fbbf24' }, { val: nonConforme.length, label: 'non conformes', color: '#f87171' }].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 28, fontWeight: 800, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: 12, color: 'var(--dark-text2)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: '#fff', padding: '48px 32px' }}>
        <div className="container-sm">

          {/* Alert box */}
          <div style={{ background: '#fef2f2', border: '1.5px solid #fecaca', borderRadius: 'var(--radius-lg)', padding: '20px 24px', marginBottom: 36, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 24, flexShrink: 0 }}>⚠️</span>
            <div>
              <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15, color: '#b91c1c', marginBottom: 6 }}>
                Action requise avant septembre 2026
              </div>
              <p style={{ fontSize: 13, color: '#7f1d1d', lineHeight: 1.7 }}>
                Si votre logiciel actuel est <strong>non conforme</strong> ou <strong>en cours d&apos;intégration</strong>, anticipez dès maintenant votre migration. Les changements de logiciel prennent en moyenne 1 à 3 mois (transfert de données, prise en main, formation). Ne pas attendre le dernier moment.
              </p>
            </div>
          </div>

          {/* ✅ CONFORMES */}
          <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>✅</span> Logiciels conformes FE 2026
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20 }}>Ces logiciels seront prêts dès septembre 2026 — vous pouvez y migrer sereinement.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 40 }}>
            {conforme.map(tool => {
              const metierInfo = METIERS.find(m => m.slug === tool.metier);
              return (
                <div key={tool.slug + tool.metier} style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 20 }}>{tool.logo}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{tool.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>
                      {metierInfo?.icon} {metierInfo?.label} · {tool.price}
                    </div>
                  </div>
                  <FeBadge status={tool.fe2026} />
                  <Link href={`/meilleur-logiciel-${tool.metier}`} style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>
                    Voir comparatif →
                  </Link>
                </div>
              );
            })}
          </div>

          {/* 🔄 EN COURS */}
          <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>🔄</span> En cours d&apos;intégration
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20 }}>Ces logiciels travaillent sur leur conformité. Vérifiez leur statut avant septembre 2026.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 40 }}>
            {partial.map(tool => {
              const metierInfo = METIERS.find(m => m.slug === tool.metier);
              return (
                <div key={tool.slug + tool.metier} style={{ background: '#fefce8', border: '1.5px solid #fde68a', borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 20 }}>{tool.logo}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15 }}>{tool.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{metierInfo?.icon} {metierInfo?.label} · {tool.price}</div>
                  </div>
                  <FeBadge status={tool.fe2026} />
                  <Link href={`/meilleur-logiciel-${tool.metier}`} style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>Voir comparatif →</Link>
                </div>
              );
            })}
          </div>

          {/* ⚠️ NON CONFORMES */}
          <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>⚠️</span> Non conformes — attention
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20 }}>Ces logiciels (principalement américains) ne seront probablement pas conformes à la réglementation française.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 48 }}>
            {nonConforme.map(tool => {
              const metierInfo = METIERS.find(m => m.slug === tool.metier);
              return (
                <div key={tool.slug + tool.metier} style={{ background: '#fef2f2', border: '1.5px solid #fecaca', borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 20 }}>{tool.logo}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 15 }}>{tool.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{metierInfo?.icon} {metierInfo?.label} · {tool.price}</div>
                  </div>
                  <FeBadge status={tool.fe2026} />
                  <Link href={`/meilleur-logiciel-${tool.metier}`} style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>Alternatives →</Link>
                </div>
              );
            })}
          </div>

          {/* FAQ */}
          <h2 style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', marginBottom: 20 }}>Questions fréquentes</h2>
          {FE_FAQS.map((f, i) => (
            <div key={i} className="faq-item">
              <div className="faq-q">{f.q}</div>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}

          {/* CTA */}
          <div className="cta-banner" style={{ marginTop: 48 }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 10 }}>
              Besoin de changer de logiciel avant septembre 2026 ?
            </h2>
            <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 24, fontSize: 14 }}>
              Notre quiz vous recommande le logiciel conforme le mieux adapté à votre métier en 90 secondes.
            </p>
            <Link href="/quiz" className="btn btn-white btn-lg">🎯 Trouver mon logiciel conforme</Link>
          </div>

          <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 20, lineHeight: 1.7 }}>
            ⚠️ Ces informations sont données à titre indicatif. Les réglementations peuvent évoluer. Consultez votre expert-comptable pour valider votre situation personnelle.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
