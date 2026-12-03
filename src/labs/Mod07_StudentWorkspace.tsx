import { useState, type ChangeEvent, type FormEvent } from 'react';

// ============================================================================
// DAY 2 • MODULE 07 — STUDENT WORKSPACE SOLUTION
// Scenario: SJBIT Digital Bus Pass Generator (Controlled Multi-Input Form)
// ============================================================================

interface BusPassForm {
  studentName: string;
  route: 'Route 01 — Kengeri Metro' | 'Route 04 — Banashankari' | 'Route 07 — Vijayanagar' | 'Route 12 — Yelahanka';
  semester: '1st Sem' | '3rd Sem' | '5th Sem' | '7th Sem';
  expressShuttle: boolean;
}

interface IssuedPass extends BusPassForm {
  passId: string;
}

const INITIAL_FORM: BusPassForm = {
  studentName: '',
  route: 'Route 01 — Kengeri Metro',
  semester: '5th Sem',
  expressShuttle: false
};

export function Mod07_StudentWorkspace() {
  const [form, setForm] = useState<BusPassForm>(INITIAL_FORM);
  const [passes, setPasses] = useState<IssuedPass[]>([
    {
      passId: 'PASS-2026-01',
      studentName: 'Rohan Kulkarni',
      route: 'Route 01 — Kengeri Metro',
      semester: '5th Sem',
      expressShuttle: true
    }
  ]);

  // ONE shared handler for text, select dropdowns, and checkbox inputs
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target;
    const value =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value;

    setForm((prev) => ({
      ...prev,
      [target.name]: value
    }));
  };

  // Submit without page reload, issue new pass card, and reset form
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.studentName.trim()) return;

    const newPass: IssuedPass = {
      ...form,
      studentName: form.studentName.trim(),
      passId: `PASS-2026-0${passes.length + 1}`
    };

    setPasses((prev) => [newPass, ...prev]);
    setForm(INITIAL_FORM);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Top Transit Header Banner */}
      <div
        style={{
          background: 'linear-gradient(120deg, #064e3b 0%, #0f766e 100%)',
          color: '#ffffff',
          borderRadius: '14px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#a7f3d0',
              textTransform: 'uppercase'
            }}
          >
            🚌 SJBIT Transport Portal
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '2px' }}>
            Smart Campus Bus Pass Application
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            padding: '6px 14px',
            borderRadius: '999px',
            fontSize: '12.5px',
            fontWeight: 700
          }}
        >
          🎫 Active Passes Issued: {passes.length}
        </div>
      </div>

      {/* Main Split Grid: Form on Left, Live Preview & Digital Passes on Right */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '18px',
          alignItems: 'start'
        }}
      >
        {/* Left: Controlled Multi-Input Application Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '14px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
            📝 New Bus Pass Request
          </div>

          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: '#334155',
                marginBottom: '4px'
              }}
            >
              Student Full Name
            </label>
            <input
              type="text"
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              placeholder="e.g. Ananya Rao"
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: '1px solid #94a3b8',
                fontSize: '13.5px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: '#334155',
                marginBottom: '4px'
              }}
            >
              Pickup Bus Route
            </label>
            <select
              name="route"
              value={form.route}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: '1px solid #94a3b8',
                fontSize: '13.5px',
                backgroundColor: '#ffffff',
                boxSizing: 'border-box'
              }}
            >
              <option value="Route 01 — Kengeri Metro">Route 01 — Kengeri Metro</option>
              <option value="Route 04 — Banashankari">Route 04 — Banashankari</option>
              <option value="Route 07 — Vijayanagar">Route 07 — Vijayanagar</option>
              <option value="Route 12 — Yelahanka">Route 12 — Yelahanka</option>
            </select>
          </div>

          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: '#334155',
                marginBottom: '4px'
              }}
            >
              Academic Semester
            </label>
            <select
              name="semester"
              value={form.semester}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: '1px solid #94a3b8',
                fontSize: '13.5px',
                backgroundColor: '#ffffff',
                boxSizing: 'border-box'
              }}
            >
              <option value="1st Sem">1st Sem</option>
              <option value="3rd Sem">3rd Sem</option>
              <option value="5th Sem">5th Sem</option>
              <option value="7th Sem">7th Sem</option>
            </select>
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 10px',
              borderRadius: '8px',
              backgroundColor: '#f0fdf4',
              border: '1px solid #bbf7d0',
              fontSize: '13px',
              fontWeight: 600,
              color: '#166534',
              cursor: 'pointer'
            }}
          >
            <input
              type="checkbox"
              name="expressShuttle"
              checked={form.expressShuttle}
              onChange={handleChange}
            />
            ⚡ Include Morning Express Shuttle Access
          </label>

          <button
            type="submit"
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#0d9488',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            🎫 Generate Digital Bus Pass
          </button>
        </form>

        {/* Right: Live Pass Preview & Issued Digital Pass Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Live Draft Card Preview */}
          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '1.5px dashed #0d9488',
              borderRadius: '12px',
              padding: '12px 14px'
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase' }}>
              👁️ Live Draft Preview (Controlled State)
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
              {form.studentName.trim() || 'Student Name'} •{' '}
              <span style={{ color: '#0d9488' }}>{form.semester}</span>
            </div>
            <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '2px' }}>
              {form.route} {form.expressShuttle ? '• ⚡ Express Enabled' : '• Standard Pickup'}
            </div>
          </div>

          {/* Issued Digital Bus Passes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#1e293b' }}>
              🪪 Issued Digital Bus Passes ({passes.length}):
            </div>

            {passes.map((pass) => (
              <div
                key={pass.passId}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderLeft: '6px solid #0d9488',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 2px 5px rgba(15, 23, 42, 0.04)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <strong style={{ fontSize: '14px', color: '#0f172a' }}>
                      {pass.studentName}
                    </strong>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        padding: '2px 7px',
                        borderRadius: '6px',
                        backgroundColor: '#ccfbf1',
                        color: '#115e59'
                      }}
                    >
                      {pass.semester}
                    </span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '3px' }}>
                    🚏 {pass.route}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      fontFamily: 'Consolas, monospace',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#64748b'
                    }}
                  >
                    {pass.passId}
                  </div>
                  {pass.expressShuttle && (
                    <span
                      style={{
                        display: 'inline-block',
                        marginTop: '4px',
                        fontSize: '11px',
                        fontWeight: 800,
                        color: '#d97706'
                      }}
                    >
                      ⚡ EXPRESS
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}