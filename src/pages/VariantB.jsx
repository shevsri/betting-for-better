import React, { useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

const proMarkets = [
  { tag: '🌱 Climate',  q: 'Will the EU Carbon Border Adjustment Mechanism hit full implementation?', yes: 77, locked: false },
  { tag: '✊ Rights',   q: 'Will the ICC issue new warrants for environmental crimes in 2026?',       yes: 44, locked: true  },
  { tag: '📊 Economy',  q: 'Will a sovereign wealth fund exceed $1T in ESG-only holdings?',          yes: 58, locked: true  },
  { tag: '❤️ Health',   q: 'Will WHO adopt a legally binding pandemic treaty by Q3 2026?',           yes: 62, locked: true  },
];

const tagColors = {
  '🌱 Climate':  '#22C55E',
  '✊ Rights':   '#A78BFA',
  '❤️ Health':   '#F87171',
  '📊 Economy':  '#F59E0B',
};

export default function VariantB({ onBack }) {
  const [billing, setBilling] = useState('annual');
  const [upgraded, setUpgraded] = useState(false);

  const price = billing === 'annual' ? '$9' : '$15';
  const period = billing === 'annual' ? '/mo · billed annually' : '/mo · billed monthly';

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
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={s.btnGhost} onClick={onBack}>← Back to home</button>
          <button style={s.btnPrimary} onClick={() => setUpgraded(true)}>Go Pro</button>
        </div>
      </nav>

      {/* HERO */}
      <motion.section
        variants={stagger} initial="hidden" animate="show"
        style={s.hero}
      >
        <motion.div variants={fadeUp} style={s.heroPill}>
          <span style={{ color: 'var(--amber)' }}>★</span> Upgrade your impact
        </motion.div>

        <motion.h1 variants={fadeUp} style={s.heroH1}>
          You've been right.<br />
          <span style={{ color: 'var(--green)' }}>Now go deeper.</span>
        </motion.h1>

        <motion.p variants={fadeUp} style={s.heroSub}>
          Unlock exclusive high-stakes markets, advanced analytics, and early
          access to emerging cause categories — only on Pro.
        </motion.p>
      </motion.section>

      {/* LOCKED MARKETS PREVIEW */}
      <section style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Pro-exclusive markets</h2>
          <span style={s.lockedBadge}>🔒 Pro only</span>
        </div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="show"
          viewport={{ once: true }}
          style={s.marketsGrid}
        >
          {proMarkets.map((m, i) => (
            <motion.div key={i} variants={fadeUp}
              style={{ ...s.marketCard, ...(m.locked ? s.marketLocked : {}) }}
            >
              {m.locked && <div style={s.lockOverlay}><span style={s.lockIcon}>🔒</span><span style={s.lockText}>Pro Market</span></div>}
              <div style={{ ...s.marketTag, color: tagColors[m.tag] }}>{m.tag}</div>
              <p style={{ ...s.marketQ, filter: m.locked ? 'blur(3px)' : 'none', userSelect: m.locked ? 'none' : 'auto' }}>{m.q}</p>
              <div style={s.progressTrack}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: m.locked ? '50%' : `${m.yes}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  style={{ ...s.progressFill, background: m.locked ? '#2A2A2A' : (tagColors[m.tag] || 'var(--green)'), filter: m.locked ? 'blur(2px)' : 'none' }}
                />
              </div>
              <div style={s.marketMeta}>
                <span style={{ color: m.locked ? '#333' : (tagColors[m.tag] || 'var(--green)'), fontWeight: 600 }}>
                  {m.locked ? '?? %' : `YES ${m.yes}%`}
                </span>
                <span style={s.metaMuted}>{m.locked ? '— locked —' : 'Pro market'}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PRICING */}
      <section style={{ ...s.section, paddingTop: 0 }}>
        <h2 style={{ ...s.sectionTitle, marginBottom: 8 }}>Simple pricing</h2>
        <p style={{ color: '#555', fontSize: 14, marginBottom: 40, fontFamily: 'var(--font-mono)' }}>Cancel anytime. No hidden fees.</p>

        {/* Billing toggle */}
        <div style={s.billingToggle}>
          {['annual', 'monthly'].map(b => (
            <button key={b} onClick={() => setBilling(b)}
              style={{ ...s.toggleBtn, ...(billing === b ? s.toggleBtnActive : {}) }}
            >
              {b === 'annual' ? 'Annual (save 40%)' : 'Monthly'}
            </button>
          ))}
        </div>

        <div style={s.pricingGrid}>
          {/* Free tier */}
          <div style={s.pricingCard}>
            <p style={s.planName}>Free</p>
            <div style={s.planPrice}><span style={s.planAmount}>$0</span><span style={s.planPeriod}> forever</span></div>
            <div style={s.divider} />
            {['50+ markets', 'Basic analytics', 'Community leaderboard', 'Monthly payouts'].map(f => (
              <div key={f} style={s.feature}><span style={{ color: '#444' }}>✓</span> {f}</div>
            ))}
            <button style={s.btnOutline} onClick={onBack}>Current plan</button>
          </div>

          {/* Pro tier */}
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            style={{ ...s.pricingCard, ...s.pricingCardPro }}
          >
            <div style={s.proBadge}>MOST POPULAR</div>
            <p style={{ ...s.planName, color: '#fff' }}>Pro</p>
            <div style={s.planPrice}>
              <span style={{ ...s.planAmount, color: 'var(--green)' }}>{price}</span>
              <span style={s.planPeriod}>{period}</span>
            </div>
            <div style={{ ...s.divider, background: '#2A2A2A' }} />
            {[
              '200+ exclusive markets',
              'Advanced predictive analytics',
              'Early access to new categories',
              'Weekly payouts',
              'Pro leaderboard & badges',
              '5% fee on winnings → cause donation',
            ].map(f => (
              <div key={f} style={{ ...s.feature, color: '#ccc' }}><span style={{ color: 'var(--green)' }}>✓</span> {f}</div>
            ))}
            {!upgraded ? (
              <button style={s.btnPrimary} onClick={() => setUpgraded(true)}>
                Upgrade to Pro →
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={s.successMsg}
              >
                ✓ Welcome to Pro!
              </motion.div>
            )}
          </motion.div>

          {/* Enterprise */}
          <div style={s.pricingCard}>
            <p style={s.planName}>Enterprise</p>
            <div style={s.planPrice}><span style={s.planAmount}>Custom</span></div>
            <div style={s.divider} />
            {['Unlimited markets', 'White-label options', 'Dedicated impact fund', 'API access', 'Custom integrations'].map(f => (
              <div key={f} style={s.feature}><span style={{ color: '#444' }}>✓</span> {f}</div>
            ))}
            <button style={s.btnOutline}>Contact us</button>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <motion.section
        variants={stagger} initial="hidden" whileInView="show"
        viewport={{ once: true }}
        style={{ ...s.section, borderTop: '1px solid #1A1A1A', paddingTop: 80 }}
      >
        <h2 style={{ ...s.sectionTitle, marginBottom: 40 }}>What Pro members say</h2>
        <div style={s.quotesGrid}>
          {[
            { q: '"The exclusive markets are on a different level. I predicted the EU carbon ruling 3 weeks early."', name: 'Tara K.', role: 'Climate analyst' },
            { q: '"Finally a platform where being right about ESG actually earns you something. Pro was worth it day one."', name: 'Marcus R.', role: 'Impact investor' },
            { q: '"The analytics dashboard alone justifies the cost. I can see exactly where my edge is."', name: 'Priya M.', role: 'Policy researcher' },
          ].map((t, i) => (
            <motion.div key={i} variants={fadeUp} style={s.quoteCard}>
              <p style={s.quoteText}>{t.q}</p>
              <div style={s.quoteAuthor}>
                <div style={s.quoteAvatar}>{t.name[0]}</div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{t.name}</p>
                  <p style={{ fontSize: 11, color: '#555', fontFamily: 'var(--font-mono)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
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
    padding: '10px 22px', borderRadius: 6, cursor: 'pointer',
  },
  btnGhost: {
    background: 'transparent', color: '#666',
    fontSize: 13, fontFamily: 'var(--font-body)',
    padding: '10px 16px', borderRadius: 6,
    border: '1px solid #2A2A2A', cursor: 'pointer',
  },
  btnOutline: {
    width: '100%', padding: '12px', borderRadius: 6,
    border: '1px solid #2A2A2A', color: '#666', fontSize: 13,
    fontFamily: 'var(--font-body)', background: 'transparent',
    cursor: 'pointer', marginTop: 'auto',
  },
  hero: {
    maxWidth: 1200, margin: '0 auto',
    padding: '80px 48px 60px',
  },
  heroPill: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: 12, fontFamily: 'var(--font-mono)',
    color: '#555', border: '1px solid #2A2A2A',
    padding: '6px 14px', borderRadius: 20, marginBottom: 28,
  },
  heroH1: {
    fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 5.5vw, 68px)',
    fontWeight: 800, lineHeight: 1.05, letterSpacing: '-2px',
    marginBottom: 20, maxWidth: 700,
  },
  heroSub: {
    fontSize: 17, color: '#666', lineHeight: 1.7,
    maxWidth: 520,
  },
  section: { maxWidth: 1200, margin: '0 auto', padding: '60px 48px' },
  sectionHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  sectionTitle: { fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700 },
  lockedBadge: {
    fontSize: 11, fontFamily: 'var(--font-mono)',
    border: '1px solid #2A2A2A', padding: '4px 10px', borderRadius: 20, color: '#555',
  },
  marketsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 },
  marketCard: {
    position: 'relative', background: '#111', border: '1px solid #1A1A1A',
    borderRadius: 10, padding: 20, overflow: 'hidden',
  },
  marketLocked: { opacity: 0.7 },
  lockOverlay: {
    position: 'absolute', top: 12, right: 12,
    display: 'flex', alignItems: 'center', gap: 6,
    background: '#1A1A1A', border: '1px solid #2A2A2A',
    padding: '4px 10px', borderRadius: 20,
  },
  lockIcon: { fontSize: 10 },
  lockText: { fontSize: 10, color: '#555', fontFamily: 'var(--font-mono)' },
  marketTag: { fontSize: 11, fontFamily: 'var(--font-mono)', marginBottom: 10 },
  marketQ: { fontSize: 13, fontWeight: 500, lineHeight: 1.5, marginBottom: 16, color: '#ddd' },
  progressTrack: { height: 4, background: '#1A1A1A', borderRadius: 2, marginBottom: 10, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2 },
  marketMeta: { display: 'flex', justifyContent: 'space-between' },
  metaMuted: { fontSize: 11, color: '#333', fontFamily: 'var(--font-mono)' },
  billingToggle: {
    display: 'inline-flex', border: '1px solid #2A2A2A', borderRadius: 8,
    overflow: 'hidden', marginBottom: 32,
  },
  toggleBtn: {
    padding: '8px 20px', fontSize: 12, fontFamily: 'var(--font-mono)',
    color: '#555', background: 'transparent', cursor: 'pointer',
    border: 'none', transition: 'all 0.2s',
  },
  toggleBtnActive: { background: '#1A1A1A', color: '#fff' },
  pricingGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, alignItems: 'start' },
  pricingCard: {
    background: '#0D0D0D', border: '1px solid #1A1A1A', borderRadius: 12,
    padding: 28, display: 'flex', flexDirection: 'column', gap: 12,
  },
  pricingCardPro: {
    background: '#111', border: '1px solid #22C55E',
    boxShadow: '0 0 40px rgba(34,197,94,0.08)',
  },
  proBadge: {
    fontSize: 10, fontFamily: 'var(--font-mono)', letterSpacing: '1px',
    color: 'var(--green)', marginBottom: 4,
  },
  planName: { fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: '#666' },
  planPrice: { display: 'flex', alignItems: 'baseline', gap: 4 },
  planAmount: { fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: '#555' },
  planPeriod: { fontSize: 12, color: '#444', fontFamily: 'var(--font-mono)' },
  divider: { height: 1, background: '#1A1A1A', margin: '4px 0' },
  feature: { fontSize: 13, color: '#555', display: 'flex', gap: 10, lineHeight: 1.5 },
  successMsg: {
    textAlign: 'center', color: 'var(--green)',
    fontFamily: 'var(--font-mono)', fontSize: 14,
    border: '1px solid #16A34A', padding: '12px',
    borderRadius: 6,
  },
  quotesGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 },
  quoteCard: {
    background: '#0D0D0D', border: '1px solid #1A1A1A', borderRadius: 10,
    padding: 24, display: 'flex', flexDirection: 'column', gap: 20,
  },
  quoteText: { fontSize: 14, color: '#888', lineHeight: 1.7, fontStyle: 'italic' },
  quoteAuthor: { display: 'flex', alignItems: 'center', gap: 12 },
  quoteAvatar: {
    width: 36, height: 36, borderRadius: '50%', background: '#1A1A1A',
    border: '1px solid #2A2A2A', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 14, fontWeight: 700, color: 'var(--green)',
  },
};
