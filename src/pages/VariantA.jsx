import React, { useState } from 'react';
import { motion } from 'framer-motion';

const markets = [
  { tag: '🌱 Climate',   q: 'Will Amazon deforestation drop 30% by end of 2026?',       yes: 63, vol: '$124K', traders: '2.8K' },
  { tag: '✊ Rights',    q: 'Will the UN pass a binding AI rights framework in 2026?',   yes: 41, vol: '$89K',  traders: '1.9K' },
  { tag: '❤️ Health',    q: 'Will WHO declare a new global health emergency this year?',  yes: 55, vol: '$201K', traders: '4.1K' },
  { tag: '📊 Economy',  q: 'Will a G20 nation adopt a carbon tax above $80/tonne?',     yes: 38, vol: '$67K',  traders: '1.2K' },
  { tag: '🌱 Climate',   q: 'Will Arctic sea ice hit a record low in summer 2026?',       yes: 71, vol: '$156K', traders: '3.3K' },
  { tag: '✊ Rights',    q: 'Will the EU ban facial recognition in public spaces?',       yes: 49, vol: '$93K',  traders: '2.1K' },
];

const tagColors = {
  '🌱 Climate':  '#22C55E',
  '✊ Rights':   '#A78BFA',
  '❤️ Health':   '#F87171',
  '📊 Economy':  '#F59E0B',
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export default function VariantA({ onUpgrade }) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <div style={{ paddingTop: 44, background: 'var(--black)', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.logo}>
          <span style={{ color: 'var(--green)', fontSize: 10 }}>●</span>
          <span>Betting for Better</span>
        </div>
        <div style={s.navLinks}>
          {['Markets', 'Leaderboard', 'About'].map(l => (
            <span key={l} style={s.navLink}>{l}</span>
          ))}
        </div>
        <button style={s.btnPrimary} onClick={onUpgrade}>Sign up free</button>
      </nav>

      {/* HERO */}
      <motion.section
        variants={stagger} initial="hidden" animate="show"
        style={s.hero}
      >
        {/* Background grid */}
        <div style={s.heroGrid} />

        <motion.div variants={fadeUp} style={s.heroPill}>
          <span style={{ color: 'var(--green)' }}>●</span> Now live — 200+ impact markets
        </motion.div>

        <motion.h1 variants={fadeUp} style={s.heroH1}>
          Put your money where<br />
          <span style={{ color: 'var(--green)' }}>your values are.</span>
        </motion.h1>

        <motion.p variants={fadeUp} style={s.heroSub}>
          Prediction markets for the causes that matter. Climate, human rights,
          public health — bet on real-world outcomes and earn when you're right.
        </motion.p>

        <motion.div variants={fadeUp} style={s.heroActions}>
          {!joined ? (
            <div style={s.emailRow}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={s.emailInput}
              />
              <button
                style={s.btnPrimary}
                onClick={() => email && setJoined(true)}
              >
                Start predicting →
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={s.successMsg}
            >
              ✓ You're on the list! We'll be in touch.
            </motion.div>
          )}
          <p style={s.heroNote}>Free to join · No credit card · Real impact</p>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={stagger} style={s.statsRow}>
          {[
            { n: '$4.2M', l: 'Total volume traded' },
            { n: '18,400', l: 'Active predictors' },
            { n: '94%', l: 'Resolved correctly' },
            { n: '12', l: 'Impact categories' },
          ].map(stat => (
            <motion.div key={stat.n} variants={fadeUp} style={s.statCard}>
              <span style={s.statNum}>{stat.n}</span>
              <span style={s.statLabel}>{stat.l}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* MARKETS GRID */}
      <section style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Live markets</h2>
          <span style={s.sectionTag}>Updated in real-time</span>
        </div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="show"
          viewport={{ once: true }}
          style={s.marketsGrid}
        >
          {markets.map((m, i) => (
            <motion.div key={i} variants={fadeUp} style={s.marketCard}
              whileHover={{ borderColor: 'var(--gray4)', y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ ...s.marketTag, color: tagColors[m.tag] || 'var(--green)' }}>
                {m.tag}
              </div>
              <p style={s.marketQ}>{m.q}</p>
              <div style={s.progressTrack}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${m.yes}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: 'easeOut', delay: i * 0.05 }}
                  style={{ ...s.progressFill, background: tagColors[m.tag] || 'var(--green)' }}
                />
              </div>
              <div style={s.marketMeta}>
                <span style={{ color: tagColors[m.tag] || 'var(--green)', fontWeight: 600 }}>YES {m.yes}%</span>
                <span style={s.metaMuted}>{m.vol} · {m.traders} traders</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ ...s.section, background: 'var(--gray1)', borderRadius: 16, margin: '0 24px 80px' }}>
        <h2 style={{ ...s.sectionTitle, marginBottom: 40 }}>How it works</h2>
        <div style={s.howGrid}>
          {[
            { n: '01', t: 'Pick a market', d: 'Browse 200+ markets across climate, rights, health, and economy.' },
            { n: '02', t: 'Place your bet', d: 'Buy YES or NO shares. Prices move as others trade — just like real markets.' },
            { n: '03', t: 'Earn on resolution', d: 'When the event resolves, correct predictions pay out at $1 per share.' },
            { n: '04', t: 'Create impact', d: 'A portion of platform fees funds the causes you predicted on.' },
          ].map(step => (
            <div key={step.n} style={s.howCard}>
              <span style={s.howNum}>{step.n}</span>
              <h3 style={s.howTitle}>{step.t}</h3>
              <p style={s.howDesc}>{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FOOTER */}
      <motion.section
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
        style={s.ctaSection}
      >
        <h2 style={s.ctaTitle}>Ready to make<br /><span style={{ color: 'var(--green)' }}>better bets?</span></h2>
        <button style={{ ...s.btnPrimary, fontSize: 15, padding: '14px 36px' }} onClick={onUpgrade}>
          Create free account →
        </button>
        <p style={{ ...s.heroNote, marginTop: 16 }}>Already a member? <span style={{ color: 'var(--green)', cursor: 'pointer' }} onClick={onUpgrade}>Go Pro ↗</span></p>
      </motion.section>

    </div>
  );
}

const s = {
  nav: {
    position: 'sticky', top: 44, zIndex: 900,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 48px', height: 64,
    background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #1A1A1A',
  },
  logo: {
    fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700,
    display: 'flex', alignItems: 'center', gap: 8,
  },
  navLinks: { display: 'flex', gap: 32 },
  navLink: { fontSize: 13, color: '#666', cursor: 'pointer' },
  btnPrimary: {
    background: 'var(--green)', color: 'var(--black)',
    fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-body)',
    padding: '10px 22px', borderRadius: 6,
    transition: 'all 0.2s',
  },
  hero: {
    position: 'relative', overflow: 'hidden',
    padding: '100px 48px 80px',
    maxWidth: 1200, margin: '0 auto',
  },
  heroGrid: {
    position: 'absolute', inset: 0, opacity: 0.04,
    backgroundImage: 'linear-gradient(#22C55E 1px, transparent 1px), linear-gradient(90deg, #22C55E 1px, transparent 1px)',
    backgroundSize: '48px 48px',
    pointerEvents: 'none',
  },
  heroPill: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: 12, fontFamily: 'var(--font-mono)',
    color: '#555', border: '1px solid #2A2A2A',
    padding: '6px 14px', borderRadius: 20, marginBottom: 32,
  },
  heroH1: {
    fontFamily: 'var(--font-display)', fontSize: 'clamp(42px, 6vw, 76px)',
    fontWeight: 800, lineHeight: 1.05, letterSpacing: '-2px',
    marginBottom: 24, maxWidth: 800,
  },
  heroSub: {
    fontSize: 18, color: '#888', lineHeight: 1.7,
    maxWidth: 560, marginBottom: 40,
  },
  heroActions: { marginBottom: 64 },
  emailRow: { display: 'flex', gap: 8, marginBottom: 12 },
  emailInput: {
    background: '#111', border: '1px solid #2A2A2A', borderRadius: 6,
    padding: '10px 16px', color: '#fff', fontSize: 14,
    width: 280, outline: 'none', fontFamily: 'var(--font-body)',
  },
  successMsg: {
    display: 'inline-block', color: 'var(--green)',
    fontFamily: 'var(--font-mono)', fontSize: 14,
    border: '1px solid #16A34A', padding: '10px 20px', borderRadius: 6,
    marginBottom: 12,
  },
  heroNote: { fontSize: 12, color: '#444', fontFamily: 'var(--font-mono)' },
  statsRow: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1,
    border: '1px solid #1A1A1A', borderRadius: 10, overflow: 'hidden',
  },
  statCard: {
    display: 'flex', flexDirection: 'column', gap: 4,
    padding: '24px 28px', background: '#0F0F0F',
  },
  statNum: { fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#fff' },
  statLabel: { fontSize: 12, color: '#555', fontFamily: 'var(--font-mono)' },
  section: { maxWidth: 1200, margin: '0 auto', padding: '80px 48px' },
  sectionHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 },
  sectionTitle: { fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 },
  sectionTag: { fontSize: 11, color: '#444', fontFamily: 'var(--font-mono)', border: '1px solid #1A1A1A', padding: '4px 10px', borderRadius: 20 },
  marketsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 },
  marketCard: {
    background: '#111', border: '1px solid #1A1A1A', borderRadius: 10,
    padding: 20, cursor: 'pointer', transition: 'all 0.2s',
  },
  marketTag: { fontSize: 11, fontFamily: 'var(--font-mono)', marginBottom: 10 },
  marketQ: { fontSize: 13, fontWeight: 500, lineHeight: 1.5, marginBottom: 16, color: '#ddd' },
  progressTrack: { height: 4, background: '#2A2A2A', borderRadius: 2, marginBottom: 10, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2 },
  marketMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  metaMuted: { fontSize: 11, color: '#444', fontFamily: 'var(--font-mono)' },
  howGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 },
  howCard: { padding: '8px 0' },
  howNum: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--green)', display: 'block', marginBottom: 12 },
  howTitle: { fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 8 },
  howDesc: { fontSize: 13, color: '#666', lineHeight: 1.6 },
  ctaSection: {
    textAlign: 'center', padding: '100px 48px',
    borderTop: '1px solid #1A1A1A',
  },
  ctaTitle: {
    fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 60px)',
    fontWeight: 800, letterSpacing: '-1.5px', marginBottom: 32, lineHeight: 1.1,
  },
};
