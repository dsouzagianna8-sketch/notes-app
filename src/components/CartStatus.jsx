import React from 'react';
import {
  BackIcon, CartIcon, BatteryIcon, PauseIcon, PlayIcon,
  DockIcon, CheckIcon, WarningIcon, NavigationIcon,
} from './Icons';

const styles = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '16px 28px',
    background: '#fff',
    borderBottom: '1px solid var(--border)',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: 'var(--bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
  },
  title: {
    fontSize: 22,
    fontWeight: 800,
    color: 'var(--text)',
  },
  body: {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 24,
    padding: '28px',
    overflow: 'auto',
  },
  card: {
    background: '#fff',
    borderRadius: 20,
    padding: '28px',
    boxShadow: 'var(--shadow)',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  bigValue: {
    fontSize: 48,
    fontWeight: 800,
    color: 'var(--text)',
    lineHeight: 1,
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 20px',
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 700,
  },
  progressBar: {
    width: '100%',
    height: 12,
    borderRadius: 6,
    background: '#E5E7EB',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
    transition: 'width 0.3s',
  },
  controlGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
  },
  controlBtn: {
    padding: '20px',
    borderRadius: 16,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
    fontSize: 15,
    fontWeight: 700,
    border: 'none',
    transition: 'transform 0.15s',
  },
  detailRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 0',
    borderBottom: '1px solid var(--border)',
  },
  detailLabel: {
    fontSize: 15,
    color: 'var(--text-secondary)',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--text)',
  },
};

function getStatusStyle(status) {
  switch (status) {
    case 'navigating':
      return { bg: '#F0FDF4', color: '#059669', text: 'Navigating' };
    case 'following':
      return { bg: '#EFF6FF', color: '#2563EB', text: 'Following' };
    case 'paused':
      return { bg: '#FEF3C7', color: '#D97706', text: 'Paused' };
    case 'returning_to_dock':
      return { bg: '#EDE9FE', color: '#7C3AED', text: 'Returning to Dock' };
    default:
      return { bg: '#F3F4F6', color: '#6B7280', text: 'Idle' };
  }
}

export default function CartStatus({ cartState, onPause, onDock, onBack }) {
  const statusStyle = getStatusStyle(cartState.status);
  const batteryColor = cartState.battery > 50 ? '#00C853' : cartState.battery > 20 ? '#FF9800' : '#F44336';

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>
          <BackIcon size={22} color="var(--text)" />
        </button>
        <CartIcon size={24} color="var(--primary)" />
        <span style={styles.title}>Cart Status & Controls</span>
      </div>

      <div style={styles.body}>
        {/* Status Card */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>Cart Status</div>
          <div style={{
            ...styles.statusBadge,
            background: statusStyle.bg,
            color: statusStyle.color,
          }}>
            <CartIcon size={20} color={statusStyle.color} />
            {statusStyle.text}
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Cart ID</span>
            <span style={styles.detailValue}>AC-2847</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Speed Mode</span>
            <span style={styles.detailValue}>Walking Pace</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Obstacle Detection</span>
            <span style={{ ...styles.detailValue, color: '#059669', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckIcon size={16} color="#059669" /> Active
            </span>
          </div>
          <div style={{ ...styles.detailRow, borderBottom: 'none' }}>
            <span style={styles.detailLabel}>Payload</span>
            <span style={styles.detailValue}>2 bags loaded</span>
          </div>
        </div>

        {/* Battery Card */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>Battery</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ ...styles.bigValue, color: batteryColor }}>{cartState.battery}</span>
            <span style={{ fontSize: 24, fontWeight: 600, color: 'var(--text-muted)' }}>%</span>
          </div>
          <div style={styles.progressBar}>
            <div style={{
              ...styles.progressFill,
              width: `${cartState.battery}%`,
              background: batteryColor,
            }} />
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Estimated Range</span>
            <span style={styles.detailValue}>4.2 km</span>
          </div>
          <div style={{ ...styles.detailRow, borderBottom: 'none' }}>
            <span style={styles.detailLabel}>Charge Time</span>
            <span style={styles.detailValue}>~45 min to full</span>
          </div>
        </div>

        {/* Controls Card */}
        <div style={{ ...styles.card, gridColumn: 'span 2' }}>
          <div style={styles.cardTitle}>Controls</div>
          <div style={styles.controlGrid}>
            <button
              style={{
                ...styles.controlBtn,
                background: cartState.status === 'paused' ? '#F0FDF4' : '#FEF3C7',
                color: cartState.status === 'paused' ? '#059669' : '#D97706',
              }}
              onClick={onPause}
            >
              {cartState.status === 'paused' ? (
                <>
                  <PlayIcon size={28} color="#059669" />
                  Resume Cart
                </>
              ) : (
                <>
                  <PauseIcon size={28} color="#D97706" />
                  Pause Cart
                </>
              )}
            </button>
            <button
              style={{
                ...styles.controlBtn,
                background: '#EDE9FE',
                color: '#7C3AED',
              }}
              onClick={onDock}
            >
              <DockIcon size={28} color="#7C3AED" />
              Send to Charging Dock
            </button>
            <button
              style={{
                ...styles.controlBtn,
                background: '#FEE2E2',
                color: '#DC2626',
              }}
            >
              <WarningIcon size={28} color="#DC2626" />
              Emergency Stop
            </button>
            <button
              style={{
                ...styles.controlBtn,
                background: '#E6F0FF',
                color: '#0066FF',
              }}
            >
              <NavigationIcon size={28} color="#0066FF" />
              Recalibrate Position
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
