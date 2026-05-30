import Link from 'next/link';
import { useState } from 'react';
import { SITE } from '../data/tools';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #e2e6ed',
      padding: '0 32px',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14 }}>⚡</div>
          <span style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontWeight: 800, fontSize: 17 }}>
            Comparatif<span style={{ color: 'var(--accent)' }}>Cabinet</span>.fr
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: 2 }} className="hide-mobile">
          {[
            { href: '/meilleur-logiciel-osteopathe', label: '🦴 Ostéopathe' },
            { href: '/meilleur-logiciel-kinesitherapeute', label: '💪 Kiné' },
            { href: '/meilleur-logiciel-tatoueur', label: '✍️ Tatoueur' },
            { href: '/meilleur-logiciel-wedding-planner', label: '💍 Wedding' },
            { href: '/meilleur-logiciel-dj-evenementiel', label: '🎧 DJ' },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{ padding: '6px 12px', borderRadius: 7, fontSize: 13, color: 'var(--text2)', fontWeight: 500, transition: 'all .15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface2)'; e.currentTarget.style.color = 'var(--text)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; }}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link href="/quiz" className="btn btn-primary btn-sm">
          🎯 Trouver mon logiciel
        </Link>
      </div>
    </nav>
  );
}
