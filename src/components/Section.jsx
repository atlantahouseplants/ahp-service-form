// Section — collapsible form section with emoji icon, title, optional badge.
// Props:
//   title      string
//   icon       string   emoji
//   badge      string | number | null  (optional count badge)
//   defaultOpen bool    (default true)
//   children   ReactNode

import { useState } from 'react';

export default function Section({ title, icon, badge, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 16,
        marginBottom: 12,
        boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '14px 16px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span
          style={{
            flex: 1,
            textAlign: 'left',
            fontSize: 15,
            fontWeight: 700,
            color: '#1a2e1a',
          }}
        >
          {title}
        </span>
        {badge != null && badge !== 0 && (
          <span
            style={{
              background: '#2a5a2a',
              color: '#fff',
              fontSize: 12,
              fontWeight: 700,
              borderRadius: 10,
              padding: '2px 8px',
              minWidth: 22,
              textAlign: 'center',
            }}
          >
            {badge}
          </span>
        )}
        <span
          style={{
            fontSize: 16,
            color: '#666',
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            display: 'inline-block',
          }}
        >
          ▾
        </span>
      </button>

      {/* Body */}
      {open && (
        <div style={{ padding: '0 16px 16px' }}>{children}</div>
      )}
    </div>
  );
}
