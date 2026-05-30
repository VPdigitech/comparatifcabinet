import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { SeoHead, JsonLD } from '../../components/Seo';
import { ARTICLES } from './index';

const CONTENT = {
  "guide-logiciel-wedding-planner-2026": {
    intro: "En 2026, un wedding planner professionnel ne peut plus gérer son activité avec Excel et Gmail. Entre la coordination de 12 à 15 prestataires, les contrats à signer, les acomptes à encaisser et l'obligation de facturation électronique dès septembre 2026, le bon logiciel devient indispensable.",
    sections: [
      {
        title: "1. Les fonctionnalités indispensables pour un wedding planner",
        content: "Un logiciel de wedding planner doit couvrir 6 fonctions clés : le CRM couples (fiche couple, historique des échanges, notes), la gestion des devis (personnalisables, avec signature électronique), les contrats (templates légaux, signature en ligne), le portail client (espace où les mariés consultent le planning et valident les choix), la facturation (acomptes, soldes, facturation électronique 2026) et le planning événement (coordination prestataires, rétro-planning).",
      },
      {
        title: "2. La facturation électronique 2026 : un critère critique",
        content: "Dès septembre 2026, les prestataires événementiels devront émettre leurs factures en format électronique structuré. Cela exclut de facto les logiciels américains comme HoneyBook ou Aisle Planner qui ne sont pas conformes à la réglementation française. EventSuite et Prestasyst sont les deux solutions françaises conformes dès le lancement.",
      },
      {
        title: "3. Notre recommandation par profil",
        content: "Pour un wedding planner débutant ou solo : EventSuite à 39€/mois est le meilleur rapport qualité/prix avec la conformité FE 2026 incluse. Pour une agence ou multi-prestataires (wedding + DJ) : Prestasyst à 29€/mois offre la gestion multi-événements la plus complète. Pour un wedding planner cherchant une interface très visuelle et ne craignant pas la non-conformité FE : HoneyBook reste l'option la plus belle, mais vérifiez votre obligation réglementaire.",
      },
      {
        title: "4. Combien ça coûte vraiment ?",
        content: "Les logiciels pour wedding planners coûtent entre 29€ et 75€/mois. Attention aux coûts cachés : certaines solutions facturent les SMS en plus, les modules de signature électronique à part, ou prennent une commission sur les paiements. Calculez le coût total sur 12 mois, pas seulement le prix d'abonnement de base.",
      },
      {
        title: "5. Comment migrer depuis Excel ou un CRM généraliste ?",
        content: "La migration prend en général 2 à 4 semaines. Exportez d'abord toutes vos données (contacts, contrats, planning) en CSV. EventSuite et Prestasyst proposent une assistance à l'import. Testez la solution pendant 30 jours sur un événement réel avant de migrer tous vos dossiers. Prévoyez ce changement avant la haute saison des mariages.",
      },
    ],
    cta: { text: "Comparer les logiciels wedding planner", href: "/meilleur-logiciel-wedding-planner" },
  },

  "guide-logiciel-osteopathe-2026": {
    intro: "Choisir son logiciel de gestion en tant qu'ostéopathe n'est pas anodin. Entre l'obligation d'hébergement HDS des données de santé, la prise de RDV en ligne, la facturation et la conformité à la facturation électronique 2026, les critères sont nombreux. Ce guide vous aide à faire le bon choix.",
    sections: [
      {
        title: "1. HDS : l'obligation non négociable",
        content: "Toutes les données de santé de vos patients doivent être hébergées sur un serveur certifié HDS (Hébergeur de Données de Santé). Ce n'est pas une option — c'est une obligation légale. Milou, MDSL et Mon Cabinet Libéral sont certifiés HDS. Perf'Osteo et Osteopathes.pro n'ont pas encore confirmé cette certification. Vérifiez ce point en priorité absolue.",
      },
      {
        title: "2. Agenda en ligne : indispensable en 2026",
        content: "80% des patients veulent prendre RDV en dehors des heures d'ouverture. Un agenda en ligne intégré évite les appels manqués et réduit les no-shows grâce aux rappels automatiques. Milou (9/10) et MDSL (9.5/10) sont les meilleurs sur ce critère. Mon Cabinet Libéral est plus basique mais gratuit.",
      },
      {
        title: "3. Facturation électronique 2026 : anticipez",
        content: "Si vous exercez en société (SELARL, SELAS...) ou en cabinet de groupe, l'obligation de facturation électronique vous concerne probablement dès septembre 2026. Milou et MDSL sont déjà conformes. Perf'Osteo n'a pas confirmé sa conformité. Vérifiez votre situation avec votre expert-comptable.",
      },
      {
        title: "4. Gratuit vs payant : que choisir ?",
        content: "Mon Cabinet Libéral offre une solution 100% gratuite solide pour démarrer. Milou est gratuit jusqu'à 40 consultations/mois, ce qui convient aux débuts. Au-delà, le passage à 30€/mois se justifie largement par le gain de temps et la réduction des no-shows. MDSL à 15€/mois est le meilleur rapport qualité/prix pour un cabinet établi.",
      },
      {
        title: "5. Migration depuis Webosteo : la marche à suivre",
        content: "Webosteo a fermé ses portes, poussant de nombreux ostéopathes vers Mon Cabinet Libéral qui propose l'import le plus fluide. Prévoyez une semaine pour la migration : export de vos données, import, vérification des dossiers patients et test de l'agenda. Ne migrez pas en pleine période chargée.",
      },
    ],
    cta: { text: "Comparer les logiciels ostéopathe", href: "/meilleur-logiciel-osteopathe" },
  },

  "facturation-electronique-2026-guide": {
    intro: "À partir du 1er septembre 2026, l'émission et la réception de factures électroniques structurées devient obligatoire pour les entreprises françaises assujetties à la TVA. Cette réforme concerne directement les professionnels libéraux et les prestataires événementiels. Voici ce que vous devez savoir.",
    sections: [
      {
        title: "1. Qui est concerné et quand ?",
        content: "En réception dès septembre 2026 : toutes les entreprises françaises assujetties à la TVA. En émission dès septembre 2027 : les TPE (moins de 10 salariés, CA < 2M€). En émission dès septembre 2026 : les PME (10 à 250 salariés, CA < 50M€). Attention : ces seuils peuvent évoluer. Consultez votre expert-comptable pour connaître votre situation exacte.",
      },
      {
        title: "2. Qu'est-ce qu'une facture électronique conforme ?",
        content: "Une facture électronique conforme n'est pas un simple PDF envoyé par email. Elle doit être émise via une Plateforme de Dématérialisation Partenaire (PDP) agrée ou le portail public Chorus Pro, au format structuré (Factur-X, UBL ou CII). Les logiciels conformes gèrent automatiquement ce processus pour vous.",
      },
      {
        title: "3. Les logiciels français conformes dès septembre 2026",
        content: "Parmi les logiciels de notre comparatif, les solutions françaises conformes dès le lancement sont : EventSuite et Prestasyst pour les prestataires événementiels, Milou et MDSL pour les ostéopathes, Doctolib Pro, Kiné Office et Cegedim pour les kinésithérapeutes, Planity et Tattooing.io pour les tatoueurs et barbiers, Hexfit pour les coachs sportifs, Vétocom, Hunimalis et Vetup pour les vétérinaires.",
      },
      {
        title: "4. Les logiciels américains : attention danger",
        content: "HoneyBook, TrueCoach, My PT Hub, Acuity Scheduling, GigSalad, Pixieset, Sprout Studio, Studio Ninja, Aisle Planner, Caterease et Mindbody sont des solutions américaines. Elles ne seront probablement jamais conformes à la facturation électronique française. Si vous êtes soumis à cette obligation, vous devrez migrer vers une solution française.",
      },
      {
        title: "5. Comment préparer votre migration avant septembre 2026",
        content: "Étape 1 : vérifiez avec votre expert-comptable si vous êtes concerné. Étape 2 : identifiez si votre logiciel actuel sera conforme. Étape 3 : si non conforme, choisissez un logiciel français de notre comparatif. Étape 4 : planifiez la migration au moins 2 à 3 mois avant l'échéance. Étape 5 : formez-vous au nouveau processus de facturation.",
      },
    ],
    cta: { text: "Voir tous les logiciels conformes FE 2026", href: "/facturation-electronique-2026" },
  },
};

export default function BlogArticle({ article, articleContent }) {
  if (!article) return null;

  const colorMap = { rose: 'var(--rose)', blue: 'var(--accent)', orange: 'var(--orange)', green: 'var(--green)' };
  const bgMap = { rose: 'var(--rose-light)', blue: 'var(--accent-light)', orange: 'var(--orange-light)', green: 'var(--green-light)' };
  const color = colorMap[article.color] || 'var(--accent)';
  const bg = bgMap[article.color] || 'var(--accent-light)';

  return (
    <>
      <SeoHead
        title={`${article.title} — ComparatifCabinet.fr`}
        description={article.desc}
        slug={`blog/${article.slug}`}
      />
      <JsonLD
        page={{ title: article.title, description: article.desc, slug: `blog/${article.slug}` }}
        breadcrumbs={[{ name: 'Accueil', url: '/' }, { name: 'Blog', url: '/blog/' }, { name: article.title, url: `/blog/${article.slug}/` }]}
      />
      <Navbar />

      {/* Dark hero */}
      <div style={{ background: 'var(--dark-bg)', padding: '56px 32px 48px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -60, right: '20%', width: 400, height: 200, borderRadius: '50%', background: `radial-gradient(circle, ${color}22, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 780, margin: '0 auto', position: 'relative' }}>
          <div style={{ fontSize: 12, color: 'var(--dark-text2)', marginBottom: 16 }}>
            <Link href="/" style={{ color: 'var(--dark-text2)' }}>Accueil</Link>
            <span style={{ margin: '0 8px' }}>›</span>
            <Link href="/blog" style={{ color: 'var(--dark-text2)' }}>Blog</Link>
            <span style={{ margin: '0 8px' }}>›</span>
            <span>{article.category}</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 12px', borderRadius: 100, background: `${color}22`, color: '#fff', border: `1px solid ${color}44`, fontSize: 12, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 16 }}>
            {article.icon} {article.category}
          </div>
          <h1 style={{ fontSize: 'clamp(22px, 3.5vw, 38px)', color: 'var(--dark-text)', marginBottom: 16, lineHeight: 1.2 }}>
            {article.title}
          </h1>
          <div style={{ fontSize: 12, color: 'var(--dark-text2)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <span>✍️ Équipe ComparatifCabinet</span>
            <span>📅 {article.date}</span>
            <span>⏱️ {article.readTime} de lecture</span>
          </div>
        </div>
      </div>

      <div style={{ background: '#fff', padding: '48px 32px' }}>
        <div className="container-sm">
          {/* Intro */}
          <div style={{ background: bg, border: `1.5px solid ${color}33`, borderRadius: 'var(--radius-lg)', padding: '20px 24px', marginBottom: 36 }}>
            <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.8, fontStyle: 'italic' }}>{articleContent.intro}</p>
          </div>

          {/* Sections */}
          {articleContent.sections.map((s, i) => (
            <div key={i} style={{ marginBottom: 32 }}>
              <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 'clamp(16px, 2.5vw, 20px)', fontWeight: 700, color: 'var(--text)', marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
                {s.title}
              </h2>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.85 }}>{s.content}</p>
            </div>
          ))}

          {/* CTA */}
          <div className="cta-banner" style={{ marginTop: 40, marginBottom: 24 }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(16px, 2.5vw, 22px)', marginBottom: 10 }}>Prêt à choisir ?</h2>
            <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: 20, fontSize: 14 }}>Comparez les meilleures solutions et trouvez celle qui correspond à votre situation.</p>
            <Link href={articleContent.cta.href} className="btn btn-white">{articleContent.cta.text} →</Link>
          </div>

          {/* Other articles */}
          <div style={{ marginTop: 40 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 16 }}>Autres guides</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ARTICLES.filter(a => a.slug !== article.slug).map(a => (
                <Link key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'var(--surface2)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12, transition: 'border-color .15s' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                    <span style={{ fontSize: 20 }}>{a.icon}</span>
                    <div>
                      <div style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{a.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{a.category} · {a.readTime}</div>
                    </div>
                    <span style={{ marginLeft: 'auto', color: 'var(--text4)', fontSize: 13 }}>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: ARTICLES.map(a => ({ params: { articleSlug: a.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const article = ARTICLES.find(a => a.slug === params.articleSlug);
  if (!article) return { notFound: true };
  return { props: { article, articleContent: CONTENT[params.articleSlug] || {} } };
}
