import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SeoHead, JsonLD } from '../components/Seo';
import { RankingTable, ComparisonTable, RelatedPages } from '../components/Tables';
import Quiz from '../components/Quiz';
import { TOOLS, METIERS, PAGES_CONFIG, FAQS } from '../data/tools';

const META = {
  osteopathe: { title: "Meilleur Logiciel Ostéopathe", desc: "Comparez les 5 meilleurs logiciels pour ostéopathe en 2026 : agenda, dossier patient HDS, facturation, RDV en ligne.", color: "blue" },
  kinesitherapeute: { title: "Meilleur Logiciel Kinésithérapeute", desc: "Comparatif 2026 des logiciels kiné : FSE/CCAM, télétransmission sécu, agenda. Trouvez votre solution.", color: "green" },
  tatoueur: { title: "Meilleur Logiciel Tatoueur & Barbier", desc: "Les meilleurs logiciels de caisse pour tatoueur et barbier en 2026 : gestion dépôts, RDV, paiement.", color: "orange" },
  "coach-sportif": { title: "Meilleur Logiciel Coach Sportif", desc: "Comparatif 2026 logiciels coach sportif : programmes, suivi client, facturation, app mobile.", color: "blue" },
  veterinaire: { title: "Meilleur Logiciel Vétérinaire & Ostéopathe Animalier", desc: "Les meilleurs logiciels vétérinaires en 2026 : dossier animal, agenda, facturation certifiée.", color: "green" },
  photographe: { title: "Meilleur Logiciel Photographe Pro", desc: "Comparatif 2026 logiciels photographe : galeries client, CRM, contrats, facturation.", color: "gray" },
  "wedding-planner": { title: "Meilleur Logiciel Wedding Planner", desc: "Les 5 meilleurs logiciels pour wedding planner en 2026 : CRM couples, devis, contrats, portail client.", color: "rose" },
  "dj-evenementiel": { title: "Meilleur Logiciel DJ & Animateur", desc: "Comparatif 2026 logiciels pour DJ et animateurs : planning, devis, contrats, espace invités.", color: "rose" },
  traiteur: { title: "Meilleur Logiciel Traiteur Événementiel", desc: "Les meilleurs logiciels pour traiteur en 2026 : gestion menus, devis, contrats, planning.", color: "orange" },
  "photographe-mariage": { title: "Meilleur Logiciel Photographe Mariage", desc: "Comparatif 2026 logiciels photographe mariage : galeries immersives, CRM, contrats, acomptes.", color: "rose" },
};

const ACCENT_BY_COLOR = {
  blue: 'var(--accent)', green: 'var(--green)', orange: 'var(--orange)',
  rose: 'var(--rose)', gray: '#6b7280',
};

const PROCESS_STEPS = [
  { n: '01', title: 'Identifiez vos 2-3 priorités', desc: 'Agenda, facturation, dossier client ou portail… Définissez vos indispensables avant de comparer.' },
  { n: '02', title: 'Vérifiez les contraintes légales', desc: 'HDS pour les données de santé, facturation électronique 2026 pour les prestataires événementiels.' },
  { n: '03', title: 'Testez avant de vous engager', desc: 'Tous les logiciels proposent un essai gratuit. Testez 2-3 solutions une semaine chacune.' },
  { n: '04', title: 'Comparez le vrai coût total', desc: 'SMS rappels, modules additionnels, commissions sur ventes : calculez le coût réel, pas seulement la base.' },
];

export default function MetierPage({ metier, tools, faqs, slug }) {
  if (!metier || !tools?.length) return null;
  const meta = META[metier] || {};
  const metierInfo = METIERS.find(m => m.slug === metier);
  const accent = ACCENT_BY_COLOR[meta.color] || 'var(--accent)';
  const top3 = tools.slice(0, 3);
  const isEventiel = metierInfo?.category === 'evenementiel';

  return (
    <>
      <SeoHead
        title={`${meta.title} en 2026 🏆 — ComparatifCabinet.fr`}
        description={meta.desc}
        slug={`meilleur-logiciel-${metier}`}
      />
      <JsonLD
        page={{ title: `${meta.title} 2026`, description: meta.desc, slug: `meilleur-logiciel-${metier}` }}
        tools={tools}
        faqs={faqs}
        breadcrumbs={[
          { name: 'Accueil', url: '/' },
          { name: meta.title, url: `/meilleur-logiciel-${metier}/` },
        ]}
      />

      <Navbar />

      {/* ── HERO SOMBRE ── */}
      <div style={{
        background: 'var(--dark-bg)',
        padding: '64px 32px 56px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -80, left: '30%', width: 500, height: 250, borderRadius: '50%', background: `radial-gradient(circle, ${accent}22, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 780, margin: '0 auto', position: 'relative' }}>
          {/* Breadcrumb */}
          <div style={{ fontSize: 12, color: 'var(--dark-text2)', marginBottom: 16 }}>
            <Link href="/" style={{ color: 'var(--dark-text2)' }}>Accueil</Link>
            <span style={{ margin: '0 8px' }}>›</span>
            <span>{meta.title}</span>
          </div>

          <div className="badge" style={{
            marginBottom: 16,
            background: `${accent}22`,
            color: '#fff',
            border: `1px solid ${accent}44`,
          }}>
            {metierInfo?.icon} Comparatif {metierInfo?.label} · Mai 2026
          </div>

          <h1 style={{ fontSize: 'clamp(26px, 4vw, 44px)', color: 'var(--dark-text)', marginBottom: 14 }}>
            {meta.title} en 2026
          </h1>
          <p style={{ fontSize: 15, color: 'var(--dark-text2)', maxWidth: 560, lineHeight: 1.75, marginBottom: 16 }}>
            {meta.desc}
          </p>
          <div style={{ fontSize: 12, color: 'var(--dark-text2)', marginBottom: 28, opacity: .7 }}>
            ✍️ Équipe ComparatifCabinet · Mis à jour <strong style={{ color: 'var(--dark-text)' }}>mai 2026</strong> · {tools.length} logiciels testés
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href="#tableau" className="btn btn-primary">Voir le classement ↓</a>
            <a href="#quiz" className="btn btn-ghost-dark">🎯 Quiz personnalisé</a>
          </div>
        </div>
      </div>

      {/* ── CONTENU BLANC ── */}
      <div style={{ background: '#fff' }}>
        <div className="container-sm" style={{ padding: '40px 32px' }}>

          {/* Verdict */}
          <div className="verdict-box" style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 10 }}>
              ⚡ Notre verdict en 30 secondes
            </div>
            <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.75 }}>
              <strong>{tools[0]?.name}</strong> est notre recommandation principale : {tools[0]?.pros?.[0]?.toLowerCase()} et {tools[0]?.pros?.[1]?.toLowerCase()}.
              {' '}<strong>{tools[1]?.name}</strong> est la meilleure alternative pour {tools[1]?.idealFor?.toLowerCase()}.
            </p>
          </div>

          {/* Tableau */}
          <h2 id="tableau" style={{ fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 8 }}>
            Classement 2026 — {tools.length} logiciels testés
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>
            Basé sur tests réels + retours d&apos;utilisateurs professionnels
          </p>
          <div style={{ marginBottom: 40 }}>
            <RankingTable tools={tools} />
          </div>

          {/* Quiz */}
          <div id="quiz" style={{ marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 8 }}>
              🎯 Quel logiciel pour votre situation ?
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 24 }}>
              5 questions · Recommandation personnalisée en 90 secondes
            </p>
            <Quiz defaultMetier={metier} />
          </div>

          {/* Deep dive */}
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 28 }}>
            Analyse détaillée de chaque logiciel
          </h2>

          {tools.map((tool, i) => (
            <div key={tool.slug} style={{
              background: i === 0 ? '#fff' : 'var(--bg)',
              border: `1.5px solid ${i === 0 ? accent + '44' : 'var(--border)'}`,
              borderRadius: 'var(--radius-lg)',
              padding: '26px 28px',
              marginBottom: 16,
              boxShadow: i === 0 ? `0 4px 16px ${accent}14` : 'var(--shadow-sm)',
            }}>
              {/* Header */}
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap' }}>
                <div style={{ width: 46, height: 46, borderRadius: 11, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                  {tool.logo}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <span style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 17, fontWeight: 700 }}>{tool.name}</span>
                    {i === 0 && <span style={{ background: 'var(--accent-light)', color: 'var(--accent)', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 4, textTransform: 'uppercase' }}>🏆 N°1</span>}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text2)' }}>{tool.tagline}</div>
                </div>
                <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 22, fontWeight: 800, color: 'var(--accent)' }}>
                  {tool.rating}<span style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 400 }}>/10</span>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 16 }}>
                <span style={{ padding: '4px 10px', borderRadius: 6, background: 'var(--surface2)', fontSize: 12, color: 'var(--text2)' }}>💰 {tool.price}</span>
                <span style={{ padding: '4px 10px', borderRadius: 6, background: 'var(--surface2)', fontSize: 12, color: 'var(--text2)' }}>🎯 {tool.idealFor}</span>
              </div>

              {/* Pros / Cons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8 }}>✓ Points forts</div>
                  {tool.pros?.map((p, j) => (
                    <div key={j} style={{ display: 'flex', gap: 7, marginBottom: 6, fontSize: 13 }}>
                      <span style={{ color: 'var(--green)', fontWeight: 700, flexShrink: 0 }}>+</span>
                      <span style={{ color: 'var(--text2)', lineHeight: 1.5 }}>{p}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8 }}>✗ Points faibles</div>
                  {tool.cons?.map((c, j) => (
                    <div key={j} style={{ display: 'flex', gap: 7, marginBottom: 6, fontSize: 13 }}>
                      <span style={{ color: '#dc2626', fontWeight: 700, flexShrink: 0 }}>−</span>
                      <span style={{ color: 'var(--text2)', lineHeight: 1.5 }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Score bars */}
              {tool.features && (
                <div style={{ marginBottom: 18 }}>
                  {Object.entries(tool.features).slice(0, 4).map(([key, val]) => (
                    <div key={key} className="sb-row">
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>
                        {key === 'agenda' ? 'Agenda' : key === 'facturation' ? 'Facturation' : key === 'mobile' ? 'App mobile' : key === 'support' ? 'Support' : key === 'crm' ? 'CRM' : key === 'contrats' ? 'Contrats' : key === 'portailClient' ? 'Portail client' : key === 'planning' ? 'Planning' : key}
                      </span>
                      <div className="sb-track">
                        <div className={`sb-fill${val >= 9.5 ? ' top' : ''}`} style={{ width: `${val * 10}%` }} />
                      </div>
                      <span className="sb-val" style={{ color: val >= 9.5 ? 'var(--green)' : 'var(--text)' }}>{val}</span>
                    </div>
                  ))}
                </div>
              )}

              <a href={tool.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Essayer {tool.name} gratuitement →
              </a>
              <span style={{ fontSize: 11, color: 'var(--text3)', marginLeft: 10 }}>Lien affilié — ne change pas votre prix</span>
            </div>
          ))}

          {/* Comparison table */}
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 26px)', margin: '40px 0 8px' }}>
            Comparatif fonctionnalité par fonctionnalité
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 18 }}>Top 3 · Scores /10 · Meilleur score surligné en vert</p>
          <div style={{ marginBottom: 40 }}>
            <ComparisonTable tools={top3} />
          </div>

          {/* Process */}
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 20 }}>
            Comment choisir votre logiciel {metierInfo?.label} ?
          </h2>
          <div style={{ marginBottom: 40 }}>
            {PROCESS_STEPS.map((s, i) => (
              <div key={i} className="process-item">
                <div className="process-num">{s.n}</div>
                <div>
                  <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 700, fontSize: 14, marginBottom: 5 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 20 }}>Questions fréquentes</h2>
          <div style={{ marginBottom: 40 }}>
            {faqs.map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">{f.q}</div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="cta-banner" style={{ marginBottom: 20 }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(18px, 3vw, 26px)', marginBottom: 10 }}>Encore indécis(e) ?</h2>
            <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 24, fontSize: 14 }}>
              Notre quiz vous recommande le logiciel parfait en 90 secondes.
            </p>
            <a href="#quiz" className="btn btn-white btn-lg">🎯 Faire le quiz gratuit</a>
          </div>
        </div>
      </div>

      <RelatedPages currentSlug={`meilleur-logiciel-${metier}`} />
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: Object.keys(TOOLS).map(m => ({ params: { slug: `meilleur-logiciel-${m}` } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const metier = params.slug.replace('meilleur-logiciel-', '');
  const tools = TOOLS[metier];
  if (!tools) return { notFound: true };
  return {
    props: {
      metier,
      tools,
      faqs: FAQS[metier] || [],
      slug: params.slug,
    },
  };
}
