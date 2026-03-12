import React, { useState } from 'react';
import { BackIcon, AlertIcon, CheckIcon } from './Icons';

const ISSUE_TYPES = [
  { id: 'connecting_flight', label: 'Connecting Flight', desc: 'Need help reaching connecting gate' },
  { id: 'lost_item', label: 'Lost Item', desc: 'Lost personal belongings' },
  { id: 'damaged_item', label: 'Damaged Item', desc: 'Luggage or item damaged' },
  { id: 'update_notes', label: 'Update Notes', desc: 'Update travel notes or preferences' },
  { id: 'cart_malfunction', label: 'Cart Malfunction', desc: 'Cart not working properly' },
  { id: 'contact_airline', label: 'Contact Airline', desc: 'Need airline assistance' },
];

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
    display: 'flex',
    gap: 28,
    padding: '28px',
    overflow: 'hidden',
  },
  left: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 4,
  },
  typeGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    flex: 1,
  },
  typeCard: {
    background: '#fff',
    borderRadius: 14,
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    cursor: 'pointer',
    border: '2px solid var(--border)',
    transition: 'border-color 0.15s',
  },
  typeCardActive: {
    borderColor: '#DC2626',
    background: '#FEF2F2',
  },
  typeLabel: {
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--text)',
  },
  typeDesc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
  },
  right: {
    width: 420,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  textarea: {
    flex: 1,
    padding: '16px',
    fontSize: 16,
    borderRadius: 14,
    border: '2px solid var(--border)',
    background: '#fff',
    color: 'var(--text)',
    resize: 'none',
    outline: 'none',
    fontFamily: 'inherit',
    lineHeight: 1.5,
  },
  submitBtn: {
    padding: '18px',
    fontSize: 17,
    fontWeight: 700,
    borderRadius: 14,
    background: '#DC2626',
    color: '#fff',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  submitBtnDisabled: {
    background: '#9CA3AF',
  },
  successCard: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    background: '#fff',
    borderRadius: 20,
    boxShadow: 'var(--shadow)',
  },
  successIcon: {
    width: 72,
    height: 72,
    borderRadius: '50%',
    background: '#F0FDF4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

export default function ReportIssue({ onBack }) {
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button style={styles.backBtn} onClick={onBack}>
            <BackIcon size={22} color="var(--text)" />
          </button>
          <AlertIcon size={24} color="#DC2626" />
          <span style={styles.title}>Report Issue</span>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 28 }}>
          <div style={styles.successCard}>
            <div style={styles.successIcon}>
              <CheckIcon size={36} color="#059669" />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)' }}>Report Submitted</div>
            <div style={{ fontSize: 16, color: 'var(--text-secondary)', textAlign: 'center', maxWidth: 360 }}>
              Your issue has been reported. Airport staff will be notified and may contact you shortly.
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-muted)', marginTop: 8 }}>
              Reference: #RPT-{Math.floor(Math.random() * 9000) + 1000}
            </div>
            <button
              style={{ ...styles.submitBtn, background: 'var(--primary)', marginTop: 16, padding: '14px 40px' }}
              onClick={onBack}
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>
          <BackIcon size={22} color="var(--text)" />
        </button>
        <AlertIcon size={24} color="#DC2626" />
        <span style={styles.title}>Report Issue</span>
      </div>

      <div style={styles.body}>
        <div style={styles.left}>
          <div style={styles.sectionTitle}>Select Issue Type</div>
          <div style={styles.typeGrid}>
            {ISSUE_TYPES.map((type) => (
              <div
                key={type.id}
                style={{
                  ...styles.typeCard,
                  ...(selected === type.id ? styles.typeCardActive : {}),
                }}
                onClick={() => setSelected(type.id)}
              >
                <div style={styles.typeLabel}>{type.label}</div>
                <div style={styles.typeDesc}>{type.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.sectionTitle}>Additional Notes</div>
          <textarea
            style={styles.textarea}
            placeholder="Describe your issue in detail..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <button
            style={{
              ...styles.submitBtn,
              ...(selected ? {} : styles.submitBtnDisabled),
            }}
            onClick={handleSubmit}
            disabled={!selected}
          >
            <AlertIcon size={20} color="#fff" />
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
}
