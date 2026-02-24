import { useState, useRef, useEffect, useCallback } from 'react';
import { CLIENT_GROUPS } from './data/clients.js';
import Section from './components/Section.jsx';
import Chip from './components/Chip.jsx';
import PhotoUpload from './components/PhotoUpload.jsx';
import SuccessScreen from './components/SuccessScreen.jsx';

// ─── Constants ────────────────────────────────────────────────────────────────

const SERVICES = [
  'Watered plants',
  'Pruned/trimmed plants',
  'Removed dead leaves/debris',
  'Pest treatment applied',
  'Fertilized plants',
  'Rotated plants',
  'Cleaned containers/pots',
  'Other (see notes)',
];

const ISSUES = [
  'None - everything looks great',
  'Pest infestation detected',
  'Disease symptoms visible',
  'Low light conditions affecting plants',
  'Overwatering evident',
  'Underwatering evident',
  'Container drainage issues',
  'Other (see notes)',
];

const HEALTH_OPTIONS = [
  {
    value: 'Excellent - All plants thriving',
    short: 'Excellent',
    desc: 'All plants thriving',
    color: '#1a7a3a',
    bg: '#eaf7ee',
  },
  {
    value: 'Good - Plants healthy, minor maintenance needed',
    short: 'Good',
    desc: 'Plants healthy, minor maintenance needed',
    color: '#3d7a4a',
    bg: '#eef7f0',
  },
  {
    value: 'Fair - Some concerns, monitoring needed',
    short: 'Fair',
    desc: 'Some concerns, monitoring needed',
    color: '#b8862a',
    bg: '#fdf6e8',
  },
  {
    value: 'Poor - Issues require attention',
    short: 'Poor',
    desc: 'Issues require attention',
    color: '#c43a3a',
    bg: '#fdf0f0',
  },
];

const STANDARDS_OPTIONS = [
  { value: 'Yes', color: '#1a7a3a' },
  { value: 'No', color: '#c43a3a' },
  { value: "I Don't Know", color: '#b8862a' },
];

const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL;
const IS_DEV_MODE =
  !WEBHOOK_URL || WEBHOOK_URL.includes('PLACEHOLDER');

// ─── Helpers ──────────────────────────────────────────────────────────────────

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function formatHeaderDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function getInitialState() {
  return {
    client: '',
    isNewClient: false,
    serviceDate: todayISO(),
    completedBy: 'Bri Finley',
    arrivalTime: '',
    departureTime: '',
    services: [],
    issues: [],
    health: '',
    standards: '',
    notes: '',
    servicePhotos: [],
    socialPhotos: [],
    replacementsNeeded: false,
    replacementList: '',
    replacementDate: '',
    replacementPhotos: [],
  };
}

// ─── Label component ──────────────────────────────────────────────────────────

function Label({ children, required }) {
  return (
    <label
      style={{
        display: 'block',
        fontSize: 13,
        fontWeight: 700,
        color: '#2a4a2a',
        marginBottom: 6,
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
      }}
    >
      {children}
      {required && <span style={{ color: '#c43a3a', marginLeft: 3 }}>*</span>}
    </label>
  );
}

// ─── Input styles ─────────────────────────────────────────────────────────────

const inputStyle = {
  width: '100%',
  padding: '11px 14px',
  fontSize: 15,
  fontFamily: 'DM Sans, -apple-system, sans-serif',
  border: '1.5px solid #ccc',
  borderRadius: 10,
  background: '#fff',
  color: '#111',
  outline: 'none',
  appearance: 'none',
  WebkitAppearance: 'none',
};

// ─── Client Dropdown ─────────────────────────────────────────────────────────

function ClientDropdown({ value, isNewClient, onChange, onNewClient, onCancelNew }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [newMode, setNewMode] = useState(false);
  const [newName, setNewName] = useState('');
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, []);

  const filteredGroups = CLIENT_GROUPS.map((g) => ({
    ...g,
    clients: g.clients.filter((c) =>
      c.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((g) => g.clients.length > 0);

  const handleSelect = (name) => {
    onChange(name, false);
    setQuery('');
    setOpen(false);
  };

  const handleAddNew = () => {
    setNewMode(true);
    setNewName('');
    setOpen(false);
  };

  const handleConfirmNew = () => {
    if (newName.trim()) {
      onNewClient(newName.trim());
      setNewMode(false);
      setNewName('');
    }
  };

  const handleCancel = () => {
    setNewMode(false);
    setNewName('');
    onCancelNew();
  };

  // New client mode
  if (newMode) {
    return (
      <div>
        <div
          style={{
            background: '#fff8e0',
            border: '1px solid #e8c84a',
            borderRadius: 10,
            padding: '10px 14px',
            fontSize: 13,
            color: '#7a5a00',
            marginBottom: 8,
          }}
        >
          ⚡ New client — Geoff will be notified to set up the account
        </div>
        <input
          ref={inputRef}
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter new client name..."
          autoFocus
          onKeyDown={(e) => e.key === 'Enter' && handleConfirmNew()}
          style={{ ...inputStyle, marginBottom: 8 }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={handleConfirmNew}
            disabled={!newName.trim()}
            style={{
              flex: 1,
              padding: '10px',
              background: newName.trim() ? '#2a5a2a' : '#ccc',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
              cursor: newName.trim() ? 'pointer' : 'not-allowed',
              fontFamily: 'inherit',
            }}
          >
            Confirm
          </button>
          <button
            type="button"
            onClick={handleCancel}
            style={{
              padding: '10px 16px',
              background: '#f0f0f0',
              color: '#333',
              border: 'none',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // Selected state
  if (value && !open) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '11px 14px',
          border: '1.5px solid #2a5a2a',
          borderRadius: 10,
          background: '#f2f8f2',
          cursor: 'pointer',
        }}
        onClick={() => { setOpen(true); setQuery(''); }}
      >
        <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: '#1a2e1a' }}>
          {value}
        </span>
        {isNewClient && (
          <span
            style={{
              fontSize: 11,
              background: '#fff8e0',
              border: '1px solid #e8c84a',
              borderRadius: 6,
              padding: '2px 6px',
              color: '#7a5a00',
              fontWeight: 700,
            }}
          >
            ⚡ New
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChange('', false);
            setQuery('');
          }}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 18,
            color: '#666',
            cursor: 'pointer',
            lineHeight: 1,
            padding: '0 2px',
            fontFamily: 'inherit',
          }}
        >
          ×
        </button>
      </div>
    );
  }

  // Search / dropdown
  return (
    <div ref={wrapperRef} style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search or select a client..."
          style={{ ...inputStyle, paddingRight: 36 }}
        />
        <span
          style={{
            position: 'absolute',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: 16,
            color: '#888',
            pointerEvents: 'none',
          }}
        >
          ▾
        </span>
      </div>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            background: '#fff',
            border: '1.5px solid #ccc',
            borderRadius: 12,
            boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
            zIndex: 999,
            maxHeight: 300,
            overflowY: 'auto',
          }}
        >
          {filteredGroups.length === 0 ? (
            <div style={{ padding: '12px 16px', color: '#888', fontSize: 14 }}>
              No clients found
            </div>
          ) : (
            filteredGroups.map((g) => (
              <div key={g.group}>
                <div
                  style={{
                    padding: '8px 16px 4px',
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#888',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    background: '#f8f8f8',
                  }}
                >
                  {g.group}
                </div>
                {g.clients.map((c) => (
                  <div
                    key={c}
                    onMouseDown={(e) => { e.preventDefault(); handleSelect(c); }}
                    onTouchEnd={(e) => { e.preventDefault(); handleSelect(c); }}
                    style={{
                      padding: '11px 16px',
                      fontSize: 15,
                      color: '#111',
                      cursor: 'pointer',
                      borderBottom: '1px solid #f0f0f0',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#f0f7f0')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                  >
                    {c}
                  </div>
                ))}
              </div>
            ))
          )}
          {/* Add new client */}
          <div
            onMouseDown={(e) => { e.preventDefault(); handleAddNew(); }}
            onTouchEnd={(e) => { e.preventDefault(); handleAddNew(); }}
            style={{
              padding: '12px 16px',
              fontSize: 14,
              fontWeight: 700,
              color: '#2a5a2a',
              cursor: 'pointer',
              borderTop: '1.5px solid #e0e0e0',
              background: '#f8fff8',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#eaf5ea')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#f8fff8')}
          >
            + Add new client
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Submission summary card ──────────────────────────────────────────────────

function SummaryCard({ form }) {
  if (!form.client) return null;

  const totalPhotos =
    form.servicePhotos.length + form.socialPhotos.length + form.replacementPhotos.length;

  const displayDate = form.serviceDate
    ? new Date(form.serviceDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    : '';

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 16,
        padding: '14px 16px',
        marginBottom: 12,
        boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
        borderLeft: '4px solid #2a5a2a',
      }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: '#888',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: 8,
        }}
      >
        Submission Summary
      </div>

      <div style={{ fontSize: 15, fontWeight: 700, color: '#1a2e1a', marginBottom: 4 }}>
        {form.client}
        {form.isNewClient && (
          <span
            style={{
              marginLeft: 8,
              fontSize: 11,
              background: '#fff8e0',
              border: '1px solid #e8c84a',
              borderRadius: 6,
              padding: '2px 6px',
              color: '#7a5a00',
              fontWeight: 700,
            }}
          >
            ⚡ New client
          </span>
        )}
      </div>

      <div style={{ fontSize: 13, color: '#555' }}>
        {displayDate}
        {form.services.length > 0 && (
          <span> · {form.services.length} service{form.services.length !== 1 ? 's' : ''}</span>
        )}
        {form.health && (
          <span> · {form.health.split(' - ')[0]}</span>
        )}
        {form.standards && (
          <span> · Standards: {form.standards}</span>
        )}
      </div>

      {totalPhotos > 0 && (
        <div style={{ fontSize: 13, color: '#555', marginTop: 2 }}>
          📸 {totalPhotos} photo{totalPhotos !== 1 ? 's' : ''}
        </div>
      )}

      {form.replacementsNeeded && (
        <div style={{ fontSize: 13, color: '#b8862a', fontWeight: 600, marginTop: 4 }}>
          🌱 Replacements will be logged
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [form, setForm] = useState(getInitialState());
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const set = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  // ── Validation ──────────────────────────────────────────────────────────────

  const firstMissingField = (() => {
    if (!form.client) return 'Select a client account';
    if (!form.serviceDate) return 'Service Date is required';
    if (!form.completedBy.trim()) return 'Completed by is required';
    if (!form.arrivalTime) return 'Arrival Time is required';
    if (!form.departureTime) return 'Departure Time is required';
    if (form.services.length === 0) return 'Select at least one service';
    if (form.issues.length === 0) return 'Select at least one issue/concern option';
    if (!form.health) return 'Select Overall Account Plant Health';
    if (!form.standards) return 'Select AHP Standards status';
    if (!form.notes.trim()) return 'Service Notes & Details are required';
    return null;
  })();

  const isValid = firstMissingField === null;

  // ── Build payload ───────────────────────────────────────────────────────────

  const buildPayload = () => {
    const payload = {
      'Select Client Account': form.client,
      'Is New Client': form.isNewClient,
      'Service Date': form.serviceDate,
      'Arrival Time': form.arrivalTime,
      'Departure Time': form.departureTime,
      'Completed by': form.completedBy,
      'Services Performed Today': form.services,
      'Any Issues or Concerns?': form.issues,
      'Overall Account Plant Health': form.health,
      'Is This Account Up To AHP Standards?': form.standards,
      'Service Notes & Details': form.notes.trim(),
      'List Replacements Needed': form.replacementsNeeded ? form.replacementList : '',
      'Replacement Date': form.replacementsNeeded ? form.replacementDate : '',
      'Submission Timestamp': new Date().toISOString(),
      'Service Photo Count': form.servicePhotos.length,
      'Social Media Photo Count': form.socialPhotos.length,
      'Replacement Photo Count': form.replacementPhotos.length,
    };

    // Attach photos as base64 arrays
    payload['Service Photos'] = form.servicePhotos.map((p) => p.dataUrl);
    payload['Social Media Photos'] = form.socialPhotos.map((p) => p.dataUrl);
    payload['Replacement Photos'] = form.replacementPhotos.map((p) => p.dataUrl);

    // 10 MB guard: if payload is too large, drop photo data
    const size = new Blob([JSON.stringify(payload)]).size;
    if (size > 10 * 1024 * 1024) {
      console.warn('[AHP] Payload exceeds 10 MB — dropping photo base64 data. Size:', size);
      payload['Service Photos'] = [];
      payload['Social Media Photos'] = [];
      payload['Replacement Photos'] = [];
    }

    return payload;
  };

  // ── Submit ───────────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    if (!isValid || submitting) return;
    setSubmitting(true);
    setSubmitError('');

    const payload = buildPayload();

    if (IS_DEV_MODE) {
      console.log('[AHP] DEV MODE — payload (not sent):', payload);
      await new Promise((r) => setTimeout(r, 600)); // simulate delay
      setSubmittedData({ ...form });
      setSubmitted(true);
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Webhook returned ${res.status} ${res.statusText}`);
      }

      setSubmittedData({ ...form });
      setSubmitted(true);
    } catch (err) {
      console.error('[AHP] Submit error:', err);
      setSubmitError(err.message || 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // ── Reset for next account ───────────────────────────────────────────────────

  const handleNext = () => {
    const keepCompletedBy = form.completedBy;
    const keepDate = form.serviceDate;
    setForm({
      ...getInitialState(),
      completedBy: keepCompletedBy,
      serviceDate: keepDate,
    });
    setSubmitted(false);
    setSubmittedData(null);
    setSubmitError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Issue toggle logic ───────────────────────────────────────────────────────

  const toggleIssue = (issue) => {
    setForm((prev) => {
      const current = prev.issues;
      if (issue === 'None - everything looks great') {
        // Selecting "None" deselects everything else
        return {
          ...prev,
          issues: current.includes(issue) ? [] : [issue],
        };
      }
      // Selecting another option deselects "None"
      const withoutNone = current.filter((i) => i !== 'None - everything looks great');
      if (withoutNone.includes(issue)) {
        return { ...prev, issues: withoutNone.filter((i) => i !== issue) };
      }
      return { ...prev, issues: [...withoutNone, issue] };
    });
  };

  // ── Success screen ───────────────────────────────────────────────────────────

  if (submitted && submittedData) {
    return <SuccessScreen data={submittedData} onNext={handleNext} />;
  }

  // ── Form render ──────────────────────────────────────────────────────────────

  return (
    <div
      style={{
        fontFamily: 'DM Sans, -apple-system, BlinkMacSystemFont, sans-serif',
        background: '#f0f4f0',
        minHeight: '100vh',
        paddingBottom: 90, // space for fixed submit bar
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          background: 'linear-gradient(145deg, #2a4a2a, #3a6a3a, #4a7a4a)',
          borderBottomLeftRadius: 22,
          borderBottomRightRadius: 22,
          padding: '20px 20px 22px',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: 'rgba(255,255,255,0.7)',
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            ATLANTA HOUSEPLANTS
          </div>
          <div
            style={{
              fontSize: 21,
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1.15,
            }}
          >
            Service Completion Form
          </div>
        </div>
        <div
          style={{
            background: 'rgba(255,255,255,0.18)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: 20,
            padding: '5px 11px',
            fontSize: 13,
            fontWeight: 600,
            color: '#fff',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            marginLeft: 10,
          }}
        >
          🌿 {formatHeaderDate()}
        </div>
      </header>

      {/* ── Sections ── */}
      <div style={{ padding: '0 12px' }}>

        {/* ── 1. Client & Timing ── */}
        <Section icon="📋" title="Client & Timing" defaultOpen={true}>

          {/* Client Account */}
          <div style={{ marginBottom: 16 }}>
            <Label required>Select Client Account</Label>
            <ClientDropdown
              value={form.client}
              isNewClient={form.isNewClient}
              onChange={(name, isNew) => setForm((p) => ({ ...p, client: name, isNewClient: isNew }))}
              onNewClient={(name) => setForm((p) => ({ ...p, client: name, isNewClient: true }))}
              onCancelNew={() => {}}
            />
          </div>

          {/* Service Date */}
          <div style={{ marginBottom: 16 }}>
            <Label required>Service Date</Label>
            <input
              type="date"
              value={form.serviceDate}
              onChange={(e) => set('serviceDate', e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Completed by */}
          <div style={{ marginBottom: 16 }}>
            <Label required>Completed by</Label>
            <input
              type="text"
              value={form.completedBy}
              onChange={(e) => set('completedBy', e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Arrival Time */}
          <div style={{ marginBottom: 16 }}>
            <Label required>Arrival Time</Label>
            <p style={{ fontSize: 12, color: '#666', marginBottom: 6 }}>
              When did you arrive at the location?
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="time"
                value={form.arrivalTime}
                onChange={(e) => set('arrivalTime', e.target.value)}
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="button"
                onClick={() => set('arrivalTime', nowHHMM())}
                style={nowBtnStyle}
              >
                Now
              </button>
            </div>
          </div>

          {/* Departure Time */}
          <div style={{ marginBottom: 0 }}>
            <Label required>Departure Time</Label>
            <p style={{ fontSize: 12, color: '#666', marginBottom: 6 }}>
              When did you leave the account?
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="time"
                value={form.departureTime}
                onChange={(e) => set('departureTime', e.target.value)}
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="button"
                onClick={() => set('departureTime', nowHHMM())}
                style={nowBtnStyle}
              >
                Now
              </button>
            </div>
          </div>
        </Section>

        {/* ── 2. Services Performed Today ── */}
        <Section
          icon="✂️"
          title="Services Performed Today"
          badge={form.services.length || null}
          defaultOpen={true}
        >
          <Label required>Services Performed Today</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            {SERVICES.map((s) => (
              <Chip
                key={s}
                label={s}
                selected={form.services.includes(s)}
                color="#2a5a2a"
                onToggle={() => {
                  setForm((prev) => ({
                    ...prev,
                    services: prev.services.includes(s)
                      ? prev.services.filter((x) => x !== s)
                      : [...prev.services, s],
                  }));
                }}
              />
            ))}
          </div>
        </Section>

        {/* ── 3. Account Assessment ── */}
        <Section icon="🩺" title="Account Assessment" defaultOpen={true}>

          {/* Issues */}
          <div style={{ marginBottom: 20 }}>
            <Label required>Any Issues or Concerns?</Label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
              {ISSUES.map((issue) => (
                <Chip
                  key={issue}
                  label={issue}
                  selected={form.issues.includes(issue)}
                  color={
                    issue === 'None - everything looks great' ? '#1a7a3a' : '#c47a2a'
                  }
                  onToggle={() => toggleIssue(issue)}
                />
              ))}
            </div>
          </div>

          {/* Health */}
          <div style={{ marginBottom: 20 }}>
            <Label required>Overall Account Plant Health</Label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
              {HEALTH_OPTIONS.map((opt) => {
                const selected = form.health === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => set('health', opt.value)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '12px 14px',
                      border: selected ? `2px solid ${opt.color}` : '1.5px solid #ddd',
                      borderRadius: 12,
                      background: selected ? opt.bg : '#fff',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      textAlign: 'left',
                      WebkitTapHighlightColor: 'transparent',
                      transition: 'all 0.15s',
                    }}
                  >
                    {/* Radio circle */}
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        border: selected ? `6px solid ${opt.color}` : '2px solid #bbb',
                        flexShrink: 0,
                        transition: 'all 0.15s',
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: selected ? opt.color : '#222',
                        }}
                      >
                        {opt.short}
                      </div>
                      <div style={{ fontSize: 12, color: '#666' }}>{opt.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Standards */}
          <div style={{ marginBottom: 20 }}>
            <Label required>Is This Account Up To AHP Standards?</Label>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              {STANDARDS_OPTIONS.map((opt) => {
                const selected = form.standards === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => set('standards', opt.value)}
                    style={{
                      flex: 1,
                      padding: '11px 8px',
                      border: selected ? `2px solid ${opt.color}` : '1.5px solid #ddd',
                      borderRadius: 24,
                      background: selected ? opt.color : '#fff',
                      color: selected ? '#fff' : '#333',
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      transition: 'all 0.15s',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    {opt.value}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <Label required>Service Notes & Details</Label>
            <textarea
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Describe the visit — observations, work completed, anything noteworthy..."
              rows={4}
              style={{
                ...inputStyle,
                resize: 'vertical',
                minHeight: 96,
                lineHeight: 1.5,
              }}
            />
          </div>
        </Section>

        {/* ── 4. Photos ── */}
        <Section icon="📸" title="Photos" defaultOpen={false}>
          <div style={{ marginBottom: 20 }}>
            <Label>Service Photos (Optional)</Label>
            <PhotoUpload
              photos={form.servicePhotos}
              onChange={(photos) => set('servicePhotos', photos)}
            />
          </div>
          <div>
            <Label>Social Media Photos (Optional)</Label>
            <PhotoUpload
              photos={form.socialPhotos}
              onChange={(photos) => set('socialPhotos', photos)}
            />
          </div>
        </Section>

        {/* ── 5. Replacements ── */}
        <Section icon="🌱" title="Replacements Needed" defaultOpen={false}>
          {/* Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <button
              type="button"
              role="switch"
              aria-checked={form.replacementsNeeded}
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  replacementsNeeded: !prev.replacementsNeeded,
                }))
              }
              style={{
                width: 48,
                height: 28,
                borderRadius: 14,
                border: 'none',
                background: form.replacementsNeeded ? '#2a5a2a' : '#ccc',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s',
                flexShrink: 0,
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 3,
                  left: form.replacementsNeeded ? 23 : 3,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  transition: 'left 0.2s',
                }}
              />
            </button>
            <span style={{ fontSize: 15, fontWeight: 600, color: '#222' }}>
              Plants need to be replaced
            </span>
          </div>

          {/* Sub-fields */}
          {form.replacementsNeeded && (
            <>
              <div style={{ marginBottom: 16 }}>
                <Label>List Replacements Needed</Label>
                <textarea
                  value={form.replacementList}
                  onChange={(e) => set('replacementList', e.target.value)}
                  placeholder={
                    'Be specific: plant type, pot size, and location.\n\ne.g., "6 inch pothos in lobby is dead. Large dracaena by window on 3rd floor — about 10 inch pot."'
                  }
                  rows={5}
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    minHeight: 110,
                    lineHeight: 1.5,
                  }}
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <Label>Replacement Date</Label>
                <input
                  type="date"
                  value={form.replacementDate}
                  onChange={(e) => set('replacementDate', e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <Label>Replacement Photos</Label>
                <PhotoUpload
                  hint="Images of plants that need to be replaced"
                  photos={form.replacementPhotos}
                  onChange={(photos) => set('replacementPhotos', photos)}
                />
              </div>
            </>
          )}
        </Section>

        {/* ── 6. Summary card ── */}
        <SummaryCard form={form} />

      </div>

      {/* ── Fixed Submit Bar ── */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '10px 12px 14px',
          background: 'rgba(240,244,240,0.97)',
          backdropFilter: 'blur(8px)',
          borderTop: '1px solid #d8e8d8',
          zIndex: 100,
        }}
      >
        {/* Helper text */}
        {!isValid && (
          <p
            style={{
              fontSize: 12,
              color: '#888',
              textAlign: 'center',
              marginBottom: 6,
              fontStyle: 'italic',
            }}
          >
            Next: {firstMissingField}
          </p>
        )}

        {/* Error message */}
        {submitError && (
          <div
            style={{
              background: '#fdf0f0',
              border: '1px solid #e8a0a0',
              borderRadius: 8,
              padding: '8px 12px',
              fontSize: 13,
              color: '#c43a3a',
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ flex: 1 }}>{submitError}</span>
            <button
              type="button"
              onClick={handleSubmit}
              style={{
                background: '#c43a3a',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                padding: '5px 10px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                flexShrink: 0,
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Submit button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid || submitting}
          style={{
            width: '100%',
            padding: '16px',
            background:
              isValid && !submitting
                ? 'linear-gradient(145deg, #2a4a2a, #4a7a4a)'
                : '#b0b0b0',
            color: '#fff',
            border: 'none',
            borderRadius: 14,
            fontSize: 16,
            fontWeight: 700,
            cursor: isValid && !submitting ? 'pointer' : 'not-allowed',
            fontFamily: 'inherit',
            transition: 'background 0.2s',
            WebkitTapHighlightColor: 'transparent',
            boxShadow: isValid && !submitting
              ? '0 3px 10px rgba(42,74,42,0.35)'
              : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {submitting ? (
            <>
              <SpinnerIcon />
              Submitting...
            </>
          ) : (
            'Submit Service Report'
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Misc small components ────────────────────────────────────────────────────

const nowBtnStyle = {
  padding: '11px 14px',
  background: '#e8f5e8',
  border: '1.5px solid #a0c8a0',
  borderRadius: 10,
  fontSize: 13,
  fontWeight: 700,
  color: '#2a5a2a',
  cursor: 'pointer',
  fontFamily: 'DM Sans, -apple-system, sans-serif',
  whiteSpace: 'nowrap',
  WebkitTapHighlightColor: 'transparent',
  flexShrink: 0,
};

function SpinnerIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      style={{
        animation: 'spin 0.75s linear infinite',
      }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 2a10 10 0 0 1 10 10" />
    </svg>
  );
}
