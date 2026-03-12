import React, { useState } from 'react';
import { DESTINATIONS } from './destinations';
import {
  GateIcon, SecurityIcon, LoungeIcon, FoodIcon, ShopIcon,
  RestroomIcon, ChargingIcon, ServiceIcon, AccessibleIcon,
  MedicalIcon, FireExitIcon, MapIcon, CartIcon, AlertIcon,
  BatteryIcon, LocationIcon,
} from './Icons';

const ICON_MAP = {
  gate: GateIcon,
  security: SecurityIcon,
  lounge: LoungeIcon,
  food: FoodIcon,
  shop: ShopIcon,
  restroom: RestroomIcon,
  charging: ChargingIcon,
  service: ServiceIcon,
  accessible: AccessibleIcon,
  medical: MedicalIcon,
  fire_exit: FireExitIcon,
  map: MapIcon,
};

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
    gap: 12,
  },
  logo: {
    fontSize: 20,
    fontWeight: 800,
    color: 'var(--primary)',
    letterSpacing: '-0.02em',
  },
  location: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    background: '#E6F0FF',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--primary)',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  statusChip: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 16px',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
  body: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '20px 28px',
    gap: 20,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    height: 52,
    padding: '0 20px',
    fontSize: 16,
    borderRadius: 14,
    border: '2px solid var(--border)',
    background: '#fff',
    color: 'var(--text)',
    outline: 'none',
  },
  grid: {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 14,
    overflow: 'auto',
    paddingBottom: 8,
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    padding: '18px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    cursor: 'pointer',
    border: '2px solid transparent',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    boxShadow: 'var(--shadow)',
    minHeight: 0,
  },
  cardIconRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--text)',
    lineHeight: 1.2,
  },
  cardDesc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.3,
  },
  cardMeta: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-muted)',
  },
  bottomBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 28px',
    background: '#fff',
    borderTop: '1px solid var(--border)',
  },
  bottomBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 20px',
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 600,
    background: '#F3F4F6',
    color: 'var(--text)',
    border: 'none',
  },
};

export default function Dashboard({ navigate, SCREENS, onSelectDestination, cartState, gpsEnabled }) {
  const [search, setSearch] = useState('');

  const filtered = DESTINATIONS.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    d.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleCardClick = (dest) => {
    if (dest.id === 'map') {
      navigate(SCREENS.MAP);
    } else {
      onSelectDestination(dest);
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.logo}>AeroNav</span>
          {gpsEnabled && (
            <div style={styles.location}>
              <LocationIcon size={16} color="var(--primary)" />
              Terminal B — Near Gate B4
            </div>
          )}
        </div>
        <div style={styles.headerRight}>
          <div
            style={{
              ...styles.statusChip,
              background: cartState.status === 'idle' ? '#F0FDF4' : '#FEF3C7',
              color: cartState.status === 'idle' ? '#059669' : '#D97706',
            }}
            onClick={() => navigate(SCREENS.CART_STATUS)}
          >
            <CartIcon size={18} color={cartState.status === 'idle' ? '#059669' : '#D97706'} />
            Cart: {cartState.status.charAt(0).toUpperCase() + cartState.status.slice(1)}
          </div>
          <div style={{ ...styles.statusChip, background: '#F3F4F6', color: 'var(--text)' }}>
            <BatteryIcon size={18} level={cartState.battery} />
            {cartState.battery}%
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={styles.body}>
        <div style={styles.searchBar}>
          <input
            style={styles.searchInput}
            placeholder="Where do you want to go?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={styles.sectionTitle}>Quick Navigation</span>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{filtered.length} destinations</span>
        </div>

        <div style={styles.grid}>
          {filtered.map((dest) => {
            const IconComp = ICON_MAP[dest.icon] || MapIcon;
            return (
              <div
                key={dest.id}
                style={styles.card}
                onClick={() => handleCardClick(dest)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = dest.color;
                  e.currentTarget.style.boxShadow = `0 4px 16px ${dest.color}22`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.boxShadow = 'var(--shadow)';
                }}
              >
                <div style={styles.cardIconRow}>
                  <div style={{ ...styles.cardIcon, background: dest.bgColor }}>
                    <IconComp size={22} color={dest.color} />
                  </div>
                  {dest.category === 'emergency' && (
                    <AlertIcon size={16} color="#EF4444" />
                  )}
                </div>
                <div style={styles.cardTitle}>{dest.title}</div>
                <div style={styles.cardDesc}>{dest.description}</div>
                {dest.distance > 0 && (
                  <div style={styles.cardMeta}>{dest.distance}m  ·  {dest.time} min walk</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <button
          style={styles.bottomBtn}
          onClick={() => navigate(SCREENS.CART_STATUS)}
        >
          <CartIcon size={18} />
          Cart Controls
        </button>
        <button
          style={styles.bottomBtn}
          onClick={() => navigate(SCREENS.MAP)}
        >
          <MapIcon size={18} />
          Full Map
        </button>
        <button
          style={{ ...styles.bottomBtn, background: '#FEE2E2', color: '#DC2626' }}
          onClick={() => navigate(SCREENS.REPORT_ISSUE)}
        >
          <AlertIcon size={18} color="#DC2626" />
          Report Issue
        </button>
      </div>
    </div>
  );
}
