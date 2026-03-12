import React from 'react';
import { GPSIcon, NavigationIcon } from './Icons';

const styles = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, #F0F2F5 0%, #E3E8F0 100%)',
  },
  card: {
    width: 560,
    background: '#fff',
    borderRadius: 24,
    padding: '48px 48px 40px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 24,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #0066FF, #0041A8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(0,102,255,0.3)',
  },
  pulse: {
    width: 120,
    height: 120,
    borderRadius: '50%',
    border: '2px solid rgba(0,102,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: 'pulse 2s ease-in-out infinite',
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    textAlign: 'center',
    color: '#1A1A2E',
  },
  desc: {
    fontSize: 17,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 1.5,
    maxWidth: 400,
  },
  buttons: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    width: '100%',
    marginTop: 8,
  },
  enableBtn: {
    width: '100%',
    padding: '18px 32px',
    fontSize: 18,
    fontWeight: 700,
    borderRadius: 14,
    background: 'linear-gradient(135deg, #0066FF, #0052CC)',
    color: '#fff',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    boxShadow: '0 4px 16px rgba(0,102,255,0.3)',
  },
  skipBtn: {
    width: '100%',
    padding: '16px 32px',
    fontSize: 16,
    fontWeight: 600,
    borderRadius: 14,
    background: 'transparent',
    color: '#6B7280',
    border: '2px solid #E5E7EB',
  },
};

export default function GPSPrompt({ onChoice }) {
  return (
    <div style={styles.container}>
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.08); opacity: 0.7; }
        }
      `}</style>
      <div style={styles.card}>
        <div style={styles.pulse}>
          <div style={styles.iconWrap}>
            <GPSIcon size={44} color="#fff" />
          </div>
        </div>
        <h2 style={styles.title}>Enable Indoor Navigation?</h2>
        <p style={styles.desc}>
          Allow the cart to determine your current location inside the terminal
          for accurate navigation and route guidance.
        </p>
        <div style={styles.buttons}>
          <button style={styles.enableBtn} onClick={() => onChoice(true)}>
            <NavigationIcon size={20} color="#fff" />
            Enable GPS Navigation
          </button>
          <button style={styles.skipBtn} onClick={() => onChoice(false)}>
            Continue Without GPS
          </button>
        </div>
      </div>
    </div>
  );
}
