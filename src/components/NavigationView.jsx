import React, { useState } from 'react';
import {
  BackIcon, NavigationIcon, LocationIcon, ClockIcon,
  WalkIcon, CartIcon, CheckIcon,
} from './Icons';
import IndoorMap from './IndoorMap';

const styles = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    background: 'var(--bg)',
  },
  mapArea: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  backBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
    width: 48,
    height: 48,
    borderRadius: 14,
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-lg)',
    border: 'none',
  },
  routeBar: {
    position: 'absolute',
    top: 20,
    left: 80,
    right: 20,
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 20px',
    background: '#fff',
    borderRadius: 14,
    boxShadow: 'var(--shadow-lg)',
  },
  routeField: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    fontWeight: 600,
  },
  routeDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
  },
  routeArrow: {
    fontSize: 18,
    color: 'var(--text-muted)',
    margin: '0 4px',
  },
  sidebar: {
    width: 380,
    background: '#fff',
    borderLeft: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px',
    gap: 20,
    overflowY: 'auto',
  },
  destTitle: {
    fontSize: 24,
    fontWeight: 800,
    color: 'var(--text)',
    letterSpacing: '-0.02em',
  },
  destDesc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    lineHeight: 1.4,
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
  },
  infoCard: {
    padding: '16px',
    borderRadius: 14,
    background: 'var(--bg)',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  infoValue: {
    fontSize: 22,
    fontWeight: 800,
    color: 'var(--text)',
  },
  infoUnit: {
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--text-secondary)',
  },
  routeSteps: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
  },
  step: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: '12px 0',
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: '50%',
    background: 'var(--primary)',
    marginTop: 3,
    flexShrink: 0,
  },
  stepLine: {
    width: 2,
    height: 24,
    background: 'var(--border)',
    marginLeft: 5,
    marginTop: -4,
    marginBottom: -4,
  },
  stepText: {
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--text)',
    lineHeight: 1.4,
  },
  startBtn: {
    padding: '20px',
    fontSize: 18,
    fontWeight: 700,
    borderRadius: 16,
    background: 'linear-gradient(135deg, #00C853, #009624)',
    color: '#fff',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    boxShadow: '0 4px 16px rgba(0,200,83,0.3)',
    marginTop: 'auto',
  },
  startBtnDisabled: {
    background: 'linear-gradient(135deg, #9CA3AF, #6B7280)',
    boxShadow: 'none',
  },
  navigatingBanner: {
    padding: '16px',
    borderRadius: 14,
    background: '#F0FDF4',
    border: '2px solid #00C853',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  navigatingText: {
    fontSize: 15,
    fontWeight: 700,
    color: '#059669',
  },
};

const ROUTE_STEPS = [
  'Start from current location',
  'Head north along Corridor B',
  'Turn right at the information desk',
  'Continue past Duty Free area',
  'Destination will be on your left',
];

export default function NavigationView({ destination, onStartNavigation, onBack, cartState }) {
  const [navigating, setNavigating] = useState(false);

  const handleStart = () => {
    setNavigating(true);
    onStartNavigation();
  };

  if (!destination) return null;

  return (
    <div style={styles.container}>
      {/* Map Area */}
      <div style={styles.mapArea}>
        <button style={styles.backBtn} onClick={onBack}>
          <BackIcon size={24} color="var(--text)" />
        </button>

        <div style={styles.routeBar}>
          <div style={styles.routeField}>
            <div style={{ ...styles.routeDot, background: '#00C853' }} />
            Current Location
          </div>
          <span style={styles.routeArrow}>&rarr;</span>
          <div style={styles.routeField}>
            <div style={{ ...styles.routeDot, background: destination.color }} />
            {destination.title}
          </div>
        </div>

        <IndoorMap destination={destination} navigating={navigating} />
      </div>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div>
          <div style={styles.destTitle}>{destination.title}</div>
          <div style={styles.destDesc}>{destination.description}</div>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <span style={styles.infoLabel}>Distance</span>
            <span style={styles.infoValue}>
              {destination.distance}<span style={styles.infoUnit}> m</span>
            </span>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoLabel}>Est. Time</span>
            <span style={styles.infoValue}>
              {destination.time}<span style={styles.infoUnit}> min</span>
            </span>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoLabel}>Route</span>
            <span style={{ ...styles.infoValue, fontSize: 16 }}>Fastest</span>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoLabel}>Cart</span>
            <span style={{ ...styles.infoValue, fontSize: 16, color: navigating ? '#059669' : '#6B7280' }}>
              {navigating ? 'Active' : 'Ready'}
            </span>
          </div>
        </div>

        <div>
          <div style={{ ...styles.infoLabel, marginBottom: 8 }}>Route Steps</div>
          <div style={styles.routeSteps}>
            {ROUTE_STEPS.map((step, i) => (
              <React.Fragment key={i}>
                <div style={styles.step}>
                  <div style={{
                    ...styles.stepDot,
                    background: i === 0 ? '#00C853' : i === ROUTE_STEPS.length - 1 ? destination.color : 'var(--primary)',
                  }} />
                  <span style={styles.stepText}>{step}</span>
                </div>
                {i < ROUTE_STEPS.length - 1 && <div style={styles.stepLine} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {navigating ? (
          <div style={styles.navigatingBanner}>
            <CheckIcon size={22} color="#059669" />
            <div>
              <div style={styles.navigatingText}>Navigation Active</div>
              <div style={{ fontSize: 13, color: '#6B7280' }}>Cart is following you to destination</div>
            </div>
          </div>
        ) : (
          <button style={styles.startBtn} onClick={handleStart}>
            <NavigationIcon size={22} color="#fff" />
            Start Navigation
          </button>
        )}
      </div>
    </div>
  );
}
