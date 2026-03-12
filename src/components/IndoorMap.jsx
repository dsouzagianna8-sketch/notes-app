import React from 'react';

// Simplified indoor airport map rendered as SVG
export default function IndoorMap({ destination, navigating }) {
  const destColor = destination?.color || '#0066FF';

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 900 800"
      style={{ background: '#F8FAFC' }}
    >
      {/* Grid lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <React.Fragment key={`g${i}`}>
          <line x1={i * 50} y1={0} x2={i * 50} y2={800} stroke="#E5E7EB" strokeWidth="0.5" />
          <line x1={0} y1={i * 50} x2={900} y2={i * 50} stroke="#E5E7EB" strokeWidth="0.5" />
        </React.Fragment>
      ))}

      {/* Terminal outline */}
      <rect x={60} y={80} width={780} height={600} rx={16} fill="#fff" stroke="#D1D5DB" strokeWidth={2} />

      {/* Main corridor */}
      <rect x={80} y={340} width={740} height={100} rx={8} fill="#F0F2F5" stroke="#D1D5DB" strokeWidth={1} />
      <text x={450} y={398} textAnchor="middle" fontSize={14} fill="#9CA3AF" fontWeight={600}>
        Main Corridor — Terminal B
      </text>

      {/* Gates section (top) */}
      <rect x={100} y={100} width={120} height={120} rx={10} fill="#E6F0FF" stroke="#93C5FD" strokeWidth={1.5} />
      <text x={160} y={155} textAnchor="middle" fontSize={13} fill="#2563EB" fontWeight={700}>Gate B1</text>
      <text x={160} y={175} textAnchor="middle" fontSize={10} fill="#6B7280">Boarding</text>

      <rect x={240} y={100} width={120} height={120} rx={10} fill="#E6F0FF" stroke="#93C5FD" strokeWidth={1.5} />
      <text x={300} y={155} textAnchor="middle" fontSize={13} fill="#2563EB" fontWeight={700}>Gate B2</text>
      <text x={300} y={175} textAnchor="middle" fontSize={10} fill="#6B7280">Boarding</text>

      <rect x={380} y={100} width={120} height={120} rx={10} fill="#E6F0FF" stroke="#93C5FD" strokeWidth={1.5} />
      <text x={440} y={155} textAnchor="middle" fontSize={13} fill="#2563EB" fontWeight={700}>Gate B3</text>
      <text x={440} y={175} textAnchor="middle" fontSize={10} fill="#6B7280">Delayed</text>

      <rect x={520} y={100} width={120} height={120} rx={10} fill="#DBEAFE" stroke="#3B82F6" strokeWidth={2} />
      <text x={580} y={155} textAnchor="middle" fontSize={13} fill="#1D4ED8" fontWeight={700}>Gate B4</text>
      <text x={580} y={175} textAnchor="middle" fontSize={10} fill="#2563EB" fontWeight={600}>Your Gate</text>

      <rect x={660} y={100} width={120} height={120} rx={10} fill="#E6F0FF" stroke="#93C5FD" strokeWidth={1.5} />
      <text x={720} y={155} textAnchor="middle" fontSize={13} fill="#2563EB" fontWeight={700}>Gate B5</text>
      <text x={720} y={175} textAnchor="middle" fontSize={10} fill="#6B7280">On Time</text>

      {/* Connecting corridor top */}
      {[160, 300, 440, 580, 720].map((x, i) => (
        <rect key={`ct${i}`} x={x - 15} y={220} width={30} height={120} rx={4} fill="#F0F2F5" stroke="#E5E7EB" strokeWidth={1} />
      ))}

      {/* Bottom area facilities */}
      <rect x={100} y={460} width={150} height={100} rx={10} fill="#FEE2E2" stroke="#FCA5A5" strokeWidth={1.5} />
      <text x={175} y={505} textAnchor="middle" fontSize={12} fill="#DC2626" fontWeight={700}>Restaurants</text>
      <text x={175} y={525} textAnchor="middle" fontSize={10} fill="#9CA3AF">Food Court</text>

      <rect x={270} y={460} width={130} height={100} rx={10} fill="#D1FAE5" stroke="#6EE7B7" strokeWidth={1.5} />
      <text x={335} y={505} textAnchor="middle" fontSize={12} fill="#059669" fontWeight={700}>Duty Free</text>
      <text x={335} y={525} textAnchor="middle" fontSize={10} fill="#9CA3AF">Shopping</text>

      <rect x={420} y={460} width={100} height={100} rx={10} fill="#DBEAFE" stroke="#93C5FD" strokeWidth={1.5} />
      <text x={470} y={505} textAnchor="middle" fontSize={12} fill="#2563EB" fontWeight={700}>Restroom</text>

      <rect x={540} y={460} width={100} height={100} rx={10} fill="#FEF3C7" stroke="#FCD34D" strokeWidth={1.5} />
      <text x={590} y={505} textAnchor="middle" fontSize={12} fill="#D97706" fontWeight={700}>Lounge</text>
      <text x={590} y={525} textAnchor="middle" fontSize={10} fill="#9CA3AF">Premium</text>

      <rect x={660} y={460} width={140} height={100} rx={10} fill="#EDE9FE" stroke="#C4B5FD" strokeWidth={1.5} />
      <text x={730} y={505} textAnchor="middle" fontSize={12} fill="#7C3AED" fontWeight={700}>Security</text>
      <text x={730} y={525} textAnchor="middle" fontSize={10} fill="#9CA3AF">Checkpoint</text>

      {/* Bottom row */}
      <rect x={100} y={580} width={120} height={80} rx={10} fill="#CFFAFE" stroke="#67E8F9" strokeWidth={1.5} />
      <text x={160} y={620} textAnchor="middle" fontSize={11} fill="#0891B2" fontWeight={700}>Info Desk</text>
      <text x={160} y={638} textAnchor="middle" fontSize={10} fill="#9CA3AF">Help</text>

      <rect x={240} y={580} width={100} height={80} rx={10} fill="#FEF3C7" stroke="#FCD34D" strokeWidth={1.5} />
      <text x={290} y={620} textAnchor="middle" fontSize={11} fill="#F59E0B" fontWeight={700}>Charging</text>

      <rect x={360} y={580} width={100} height={80} rx={10} fill="#FEE2E2" stroke="#FCA5A5" strokeWidth={1.5} />
      <text x={410} y={620} textAnchor="middle" fontSize={11} fill="#DC2626" fontWeight={700}>Medical</text>
      <text x={410} y={638} textAnchor="middle" fontSize={10} fill="#9CA3AF">Aid</text>

      {/* Emergency exits */}
      <rect x={80} y={360} width={16} height={60} rx={4} fill="#FEE2E2" stroke="#EF4444" strokeWidth={1.5} />
      <text x={70} y={395} textAnchor="middle" fontSize={8} fill="#EF4444" fontWeight={700} transform="rotate(-90 70 395)">EXIT</text>

      <rect x={804} y={360} width={16} height={60} rx={4} fill="#FEE2E2" stroke="#EF4444" strokeWidth={1.5} />
      <text x={830} y={395} textAnchor="middle" fontSize={8} fill="#EF4444" fontWeight={700} transform="rotate(90 830 395)">EXIT</text>

      {/* Navigation route path */}
      <path
        d="M 200 390 L 400 390 L 400 350 L 580 350 L 580 220"
        fill="none"
        stroke={destColor}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={navigating ? "none" : "12 6"}
        opacity={0.8}
      >
        {navigating && (
          <animate
            attributeName="stroke-dasharray"
            values="0 1200;1200 0"
            dur="3s"
            repeatCount="indefinite"
          />
        )}
      </path>

      {/* Start point (current location) */}
      <circle cx={200} cy={390} r={14} fill="#00C853" opacity={0.2} />
      <circle cx={200} cy={390} r={8} fill="#00C853" />
      <circle cx={200} cy={390} r={4} fill="#fff" />

      {/* Destination point */}
      <circle cx={580} cy={160} r={18} fill={destColor} opacity={0.2}>
        {navigating && (
          <animate attributeName="r" values="18;26;18" dur="1.5s" repeatCount="indefinite" />
        )}
      </circle>
      <circle cx={580} cy={160} r={10} fill={destColor} />
      <circle cx={580} cy={160} r={5} fill="#fff" />

      {/* You are here label */}
      <rect x={140} y={410} width={120} height={28} rx={6} fill="#00C853" />
      <text x={200} y={429} textAnchor="middle" fontSize={12} fill="#fff" fontWeight={700}>You are here</text>

      {/* Destination label */}
      <rect x={500} y={190} width={160} height={28} rx={6} fill={destColor} />
      <text x={580} y={209} textAnchor="middle" fontSize={12} fill="#fff" fontWeight={700}>{destination?.title || 'Destination'}</text>

      {/* Distance marker */}
      <rect x={350} y={360} width={80} height={24} rx={6} fill="#fff" stroke="#D1D5DB" strokeWidth={1} />
      <text x={390} y={377} textAnchor="middle" fontSize={11} fill="#6B7280" fontWeight={600}>{destination?.distance || 0}m</text>
    </svg>
  );
}
