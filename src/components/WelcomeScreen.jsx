import React, { useState, useEffect } from 'react';
import { PlaneIcon, CartIcon } from './Icons';

const styles = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0066FF 0%, #0041A8 50%, #002D75 100%)',
    color: '#fff',
    position: 'relative',
    overflow: 'hidden',
  },
  bgPattern: {
    position: 'absolute',
    inset: 0,
    opacity: 0.06,
    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 40px, #fff 40px, #fff 41px)`,
  },
  content: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 24,
  },
  iconRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    marginBottom: 8,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
  },
  title: {
    fontSize: 42,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    textAlign: 'center',
    lineHeight: 1.1,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 400,
    opacity: 0.85,
    textAlign: 'center',
    maxWidth: 500,
    lineHeight: 1.4,
  },
  button: {
    marginTop: 16,
    padding: '20px 64px',
    fontSize: 20,
    fontWeight: 700,
    borderRadius: 16,
    background: '#fff',
    color: '#0066FF',
    border: 'none',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    letterSpacing: '-0.01em',
  },
  hint: {
    marginTop: 8,
    fontSize: 15,
    opacity: 0.6,
  },
  langBar: {
    position: 'absolute',
    top: 24,
    right: 32,
    display: 'flex',
    gap: 8,
  },
  langBtn: {
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 600,
    borderRadius: 8,
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.2)',
    backdropFilter: 'blur(10px)',
  },
  langBtnActive: {
    background: 'rgba(255,255,255,0.3)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  time: {
    position: 'absolute',
    top: 28,
    left: 32,
    fontSize: 16,
    fontWeight: 600,
    opacity: 0.8,
  },
};

export default function WelcomeScreen({ onStart }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div style={styles.container}>
      <div style={styles.bgPattern} />
      <div style={styles.time}>{timeStr}</div>
      <div style={styles.langBar}>
        <button style={{ ...styles.langBtn, ...styles.langBtnActive }}>EN</button>
        <button style={styles.langBtn}>ES</button>
        <button style={styles.langBtn}>FR</button>
        <button style={styles.langBtn}>AR</button>
      </div>
      <div style={styles.content}>
        <div style={styles.iconRow}>
          <div style={styles.iconCircle}>
            <PlaneIcon size={40} color="#fff" />
          </div>
          <div style={styles.iconCircle}>
            <CartIcon size={40} color="#fff" />
          </div>
        </div>
        <h1 style={styles.title}>Airport Smart Cart</h1>
        <p style={styles.subtitle}>
          Your personal luggage cart with built-in navigation.
          Let us guide you through the terminal.
        </p>
        <button style={styles.button} onClick={onStart}>
          Get Started
        </button>
        <p style={styles.hint}>Touch anywhere to begin</p>
      </div>
    </div>
  );
}
