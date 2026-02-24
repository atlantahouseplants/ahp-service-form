// PhotoUpload — multi-file image picker with thumbnails and remove buttons.
// Props:
//   label      string
//   hint       string | null
//   photos     array of { file, dataUrl } objects
//   onChange   fn(newPhotosArray)

import { useRef } from 'react';

export default function PhotoUpload({ label, hint, photos, onChange }) {
  const inputRef = useRef(null);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const readers = files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve({ file, dataUrl: ev.target.result });
          reader.readAsDataURL(file);
        })
    );

    Promise.all(readers).then((newItems) => {
      onChange([...photos, ...newItems]);
    });

    // Reset input so same file can be re-added if removed
    e.target.value = '';
  };

  const remove = (idx) => {
    onChange(photos.filter((_, i) => i !== idx));
  };

  return (
    <div style={{ marginTop: 4 }}>
      {hint && (
        <p style={{ fontSize: 13, color: '#666', marginBottom: 8 }}>{hint}</p>
      )}

      {/* Thumbnails */}
      {photos.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 10,
          }}
        >
          {photos.map((p, i) => (
            <div
              key={i}
              style={{ position: 'relative', width: 72, height: 72 }}
            >
              <img
                src={p.dataUrl}
                alt={`Photo ${i + 1}`}
                style={{
                  width: 72,
                  height: 72,
                  objectFit: 'cover',
                  borderRadius: 8,
                  border: '1.5px solid #ddd',
                }}
              />
              <button
                type="button"
                onClick={() => remove(i)}
                style={{
                  position: 'absolute',
                  top: -6,
                  right: -6,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: '#c43a3a',
                  color: '#fff',
                  border: 'none',
                  fontSize: 13,
                  fontWeight: 700,
                  lineHeight: 1,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload button + counter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '9px 16px',
            background: '#f0f4f0',
            border: '1.5px solid #b0c8b0',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            color: '#2a5a2a',
            cursor: 'pointer',
            fontFamily: 'inherit',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          📷 Upload
        </button>
        {photos.length > 0 && (
          <span style={{ fontSize: 13, color: '#555' }}>
            {photos.length} photo{photos.length !== 1 ? 's' : ''} attached
          </span>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        multiple
        onChange={handleFiles}
        style={{ display: 'none' }}
      />
    </div>
  );
}
