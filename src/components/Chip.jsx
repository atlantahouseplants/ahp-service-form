// Chip — a toggleable multi-select tag button.
// Props:
//   label      string   display text
//   selected   bool     is this chip currently selected?
//   onToggle   fn()     called when tapped
//   color      string   hex color for selected state (optional, default green)
//   disabled   bool     (optional)

export default function Chip({ label, selected, onToggle, color = '#2a5a2a', disabled = false }) {
  const selectedStyle = {
    background: color,
    color: '#fff',
    borderColor: color,
  };

  const defaultStyle = {
    background: '#fff',
    color: '#333',
    borderColor: '#ccc',
  };

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onToggle}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '8px 14px',
        borderRadius: 20,
        border: '1.5px solid',
        fontSize: 14,
        fontFamily: 'inherit',
        fontWeight: selected ? 600 : 400,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease',
        userSelect: 'none',
        WebkitTapHighlightColor: 'transparent',
        opacity: disabled ? 0.5 : 1,
        ...(selected ? selectedStyle : defaultStyle),
      }}
    >
      {label}
    </button>
  );
}
