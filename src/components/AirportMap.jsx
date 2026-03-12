import React from 'react';
import { BackIcon, MapIcon, LocationIcon } from './Icons';
import { DESTINATIONS } from './destinations';
import IndoorMap from './IndoorMap';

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
    justifyContent: 'space-between',
    padding: '16px 28px',
    background: '#fff',
    borderBottom: '1px solid var(--border)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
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
    display: 'flex',
    overflow: 'hidden',
  },
  mapArea: {
    flex: 1,
    position: 'relative',
  },
  sidebar: {
    width: 300,
    background: '#fff',
    borderLeft: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
  sidebarTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    padding: '16px 20px 8px',
  },
  destItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 20px',
    cursor: 'pointer',
    borderBottom: '1px solid var(--border)',
    transition: 'background 0.15s',
  },
  destDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    flexShrink: 0,
  },
  destName: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--text)',
  },
  destDist: {
    fontSize: 12,
    color: 'var(--text-muted)',
    marginLeft: 'auto',
  },
  legend: {
    padding: '16px 20px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    color: 'var(--text-secondary)',
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
};

export default function AirportMap({ onSelectDestination, onBack }) {
  const navigableDestinations = DESTINATIONS.filter(d => d.distance > 0);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <button style={styles.backBtn} onClick={onBack}>
            <BackIcon size={22} color="var(--text)" />
          </button>
          <MapIcon size={24} color="var(--primary)" />
          <span style={styles.title}>Airport Terminal Map</span>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 16px', borderRadius: 10,
          background: '#F0FDF4', color: '#059669',
          fontSize: 14, fontWeight: 600,
        }}>
          <LocationIcon size={16} color="#059669" />
          Terminal B — Near Gate B4
        </div>
      </div>

      <div style={styles.body}>
        <div style={styles.mapArea}>
          <IndoorMap destination={{ title: 'Airport Overview', color: '#0066FF', distance: 0 }} navigating={false} />
        </div>

        <div style={styles.sidebar}>
          <div style={styles.sidebarTitle}>Destinations</div>
          {navigableDestinations.map((dest) => (
            <div
              key={dest.id}
              style={styles.destItem}
              onClick={() => onSelectDestination(dest)}
              onMouseEnter={(e) => { e.currentTarget.style.background = dest.bgColor; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              <div style={{ ...styles.destDot, background: dest.color }} />
              <span style={styles.destName}>{dest.title}</span>
              <span style={styles.destDist}>{dest.distance}m</span>
            </div>
          ))}

          <div style={styles.legend}>
            <div style={styles.sidebarTitle}>Legend</div>
            <div style={styles.legendItem}>
              <div style={{ ...styles.legendColor, background: '#E6F0FF', border: '1px solid #93C5FD' }} />
              Gates
            </div>
            <div style={styles.legendItem}>
              <div style={{ ...styles.legendColor, background: '#D1FAE5', border: '1px solid #6EE7B7' }} />
              Shops
            </div>
            <div style={styles.legendItem}>
              <div style={{ ...styles.legendColor, background: '#FEE2E2', border: '1px solid #FCA5A5' }} />
              Food & Medical
            </div>
            <div style={styles.legendItem}>
              <div style={{ ...styles.legendColor, background: '#EDE9FE', border: '1px solid #C4B5FD' }} />
              Security
            </div>
            <div style={styles.legendItem}>
              <div style={{ ...styles.legendColor, background: '#F0F2F5', border: '1px solid #D1D5DB' }} />
              Corridors
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
