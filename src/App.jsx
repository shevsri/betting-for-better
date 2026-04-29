import React, { useState } from 'react';
import VariantA from './pages/VariantA';
import VariantB from './pages/VariantB';

export default function App() {
  const [page, setPage] = useState('a');

  return (
    <>
      {/* Campaign switcher bar */}
      <div style={styles.switcher}>
        <span style={styles.switcherLabel}>Campaign Variants:</span>
        <button
          onClick={() => setPage('a')}
          style={{ ...styles.switchBtn, ...(page === 'a' ? styles.switchBtnActive : {}) }}
        >
          A — New User Acquisition
        </button>
        <button
          onClick={() => setPage('b')}
          style={{ ...styles.switchBtn, ...(page === 'b' ? styles.switchBtnActive : {}) }}
        >
          B — Product Upgrade
        </button>
      </div>

      {page === 'a' ? (
        <VariantA onUpgrade={() => setPage('b')} />
      ) : (
        <VariantB onBack={() => setPage('a')} />
      )}
    </>
  );
}

const styles = {
  switcher: {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 1000,
    background: 'rgba(10,10,10,0.95)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #2A2A2A',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 24px',
  },
  switcherLabel: {
    fontSize: 11,
    color: '#555',
    fontFamily: "'DM Mono', monospace",
    letterSpacing: '0.5px',
    marginRight: 8,
  },
  switchBtn: {
    fontSize: 11,
    fontFamily: "'DM Mono', monospace",
    padding: '5px 14px',
    borderRadius: 4,
    border: '1px solid #2A2A2A',
    color: '#666',
    background: 'transparent',
    transition: 'all 0.2s',
    letterSpacing: '0.3px',
  },
  switchBtnActive: {
    background: '#22C55E',
    color: '#000',
    border: '1px solid #22C55E',
    fontWeight: 600,
  },
};
