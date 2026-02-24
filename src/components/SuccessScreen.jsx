// SuccessScreen — shown after a successful submission.
// Props:
//   data        object — the submitted form state
//   onNext      fn()   — resets the form for the next account

export default function SuccessScreen({ data, onNext }) {
  const {
    client,
    isNewClient,
    serviceDate,
    arrivalTime,
    departureTime,
    services,
    health,
    standards,
    replacementsNeeded,
    servicePhotos,
    socialPhotos,
    replacementPhotos,
  } = data;

  const totalPhotos =
    (servicePhotos?.length || 0) +
    (socialPhotos?.length || 0) +
    (replacementPhotos?.length || 0);

  // Format date for display
  const displayDate = serviceDate
    ? new Date(serviceDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    : serviceDate;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f0f4f0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        fontFamily: 'DM Sans, -apple-system, sans-serif',
      }}
    >
      {/* Green checkmark */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #2a7a3a, #4a9a5a)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
          boxShadow: '0 4px 16px rgba(42,90,42,0.3)',
        }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path
            d="M8 18l7 7 13-14"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1
        style={{
          fontSize: 22,
          fontWeight: 800,
          color: '#1a2e1a',
          marginBottom: 6,
          textAlign: 'center',
        }}
      >
        Service Report Submitted
      </h1>

      <p
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: '#2a5a2a',
          marginBottom: 20,
          textAlign: 'center',
        }}
      >
        {client}
      </p>

      {/* Summary card */}
      <div
        style={{
          background: '#fff',
          borderRadius: 16,
          padding: '18px 20px',
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          marginBottom: 16,
        }}
      >
        <p style={{ fontSize: 14, color: '#555', marginBottom: 8 }}>
          📅 {displayDate} · {arrivalTime} → {departureTime}
        </p>
        <p style={{ fontSize: 14, color: '#555', marginBottom: 8 }}>
          ✂️ {services.length} service{services.length !== 1 ? 's' : ''} · {health?.split(' - ')[0]} · Standards: {standards}
        </p>

        {isNewClient && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: '#fff8e0',
              border: '1px solid #e8c84a',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: 13,
              fontWeight: 600,
              color: '#7a5a00',
              marginBottom: 6,
            }}
          >
            ⚡ New client — Geoff has been notified
          </div>
        )}

        {replacementsNeeded && (
          <p style={{ fontSize: 14, color: '#b8862a', fontWeight: 600, marginTop: 4 }}>
            🌱 Replacements logged to procurement queue
          </p>
        )}

        {totalPhotos > 0 && (
          <p style={{ fontSize: 14, color: '#555', marginTop: 4 }}>
            📸 {totalPhotos} photo{totalPhotos !== 1 ? 's' : ''} uploaded
          </p>
        )}
      </div>

      {/* Next Account button */}
      <button
        type="button"
        onClick={onNext}
        style={{
          width: '100%',
          maxWidth: 400,
          padding: '16px',
          background: 'linear-gradient(145deg, #2a4a2a, #4a7a4a)',
          color: '#fff',
          border: 'none',
          borderRadius: 14,
          fontSize: 16,
          fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'inherit',
          WebkitTapHighlightColor: 'transparent',
          boxShadow: '0 3px 10px rgba(42,74,42,0.35)',
        }}
      >
        Next Account →
      </button>
    </div>
  );
}
