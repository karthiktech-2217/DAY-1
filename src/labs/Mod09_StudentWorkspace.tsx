import { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 09 — STUDENT WORKSPACE SOLUTION
// Scenario: Hackathon Readiness Checklist (Sibling A) + Circular Progress Ring (Sibling B)
// ============================================================================

interface ChecklistItem {
  id: string;
  label: string;
  tag: string;
  completed: boolean;
}

const INITIAL_CHECKLIST: ChecklistItem[] = [
  { id: 'chk-1', label: 'Initialize Vite + React + TypeScript repo', tag: 'Setup', completed: true },
  { id: 'chk-2', label: 'Configure Tailwind / Custom CSS theme tokens', tag: 'UI', completed: true },
  { id: 'chk-3', label: 'Lift shared state to parent container', tag: 'React', completed: false },
  { id: 'chk-4', label: 'Connect REST API & handle loading states', tag: 'Data', completed: false },
  { id: 'chk-5', label: 'Deploy production build & verify demo link', tag: 'Ship', completed: false }
];

// Sibling Component A: Interactive Checklist Panel
function TaskChecklistPanel({
  items,
  onToggleItem
}: {
  items: ChecklistItem[];
  onToggleItem: (id: string) => void;
}) {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '14px',
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 800,
            color: '#6366f1',
            letterSpacing: '0.06em',
            textTransform: 'uppercase'
          }}
        >
          SIBLING A • &lt;TaskChecklistPanel /&gt;
        </span>
        <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
          Click any task to toggle
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onToggleItem(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '10px 12px',
              borderRadius: '10px',
              border: `1.5px solid ${item.completed ? '#a7f3d0' : '#e2e8f0'}`,
              backgroundColor: item.completed ? '#ecfdf5' : '#f8fafc',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '6px',
                  backgroundColor: item.completed ? '#10b981' : '#ffffff',
                  border: `2px solid ${item.completed ? '#10b981' : '#94a3b8'}`,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                {item.completed ? '✓' : ''}
              </div>
              <span
                style={{
                  fontSize: '13.5px',
                  fontWeight: 600,
                  color: item.completed ? '#065f46' : '#1e293b',
                  textDecoration: item.completed ? 'line-through' : 'none'
                }}
              >
                {item.label}
              </span>
            </div>

            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
                backgroundColor: item.completed ? '#d1fae5' : '#e0e7ff',
                color: item.completed ? '#047857' : '#4338ca'
              }}
            >
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sibling Component B: Live Circular Progress & Readiness Gauge
function ProgressGaugePanel({
  items,
  onMarkAllDone,
  onResetAll
}: {
  items: ChecklistItem[];
  onMarkAllDone: () => void;
  onResetAll: () => void;
}) {
  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const isReady = percentage === 100;

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, #1e1b4b 0%, #312e81 100%)',
        color: '#ffffff',
        borderRadius: '14px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '16px',
        boxShadow: '0 8px 20px rgba(30, 27, 75, 0.2)'
      }}
    >
      <div>
        <div
          style={{
            fontSize: '11px',
            fontWeight: 800,
            color: '#a5b4fc',
            letterSpacing: '0.06em',
            textTransform: 'uppercase'
          }}
        >
          SIBLING B • &lt;ProgressGaugePanel /&gt;
        </div>
        <div style={{ fontSize: '16px', fontWeight: 800, marginTop: '4px' }}>
          Live Sprint Completion
        </div>
      </div>

      {/* Circular SVG Progress Ring */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <div style={{ position: 'relative', width: '108px', height: '108px', flexShrink: 0 }}>
          <svg width="108" height="108" style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx="54"
              cy="54"
              r={radius}
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="54"
              cy="54"
              r={radius}
              stroke={isReady ? '#34d399' : '#38bdf8'}
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              style={{ transition: 'stroke-dashoffset 0.3s ease, stroke 0.3s ease' }}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 800,
              color: isReady ? '#6ee7b7' : '#ffffff'
            }}
          >
            {percentage}%
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#e0e7ff' }}>
            {completedCount} of {totalCount} Tasks Done
          </div>
          <span
            style={{
              display: 'inline-block',
              width: 'fit-content',
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 800,
              backgroundColor: isReady ? 'rgba(52, 211, 153, 0.2)' : 'rgba(56, 189, 248, 0.2)',
              color: isReady ? '#6ee7b7' : '#7dd3fc'
            }}
          >
            {isReady ? '🚀 Ready for Demo!' : '⚡ In Progress'}
          </span>
        </div>
      </div>

      {/* Synced Parent Controls */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          type="button"
          onClick={onMarkAllDone}
          disabled={isReady}
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isReady ? 'rgba(255, 255, 255, 0.1)' : '#10b981',
            color: isReady ? '#94a3b8' : '#0f172a',
            fontWeight: 800,
            fontSize: '12px',
            cursor: isReady ? 'not-allowed' : 'pointer'
          }}
        >
          ✓ Complete All
        </button>
        <button
          type="button"
          onClick={onResetAll}
          style={{
            padding: '8px 12px',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            backgroundColor: 'transparent',
            color: '#e0e7ff',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          ↺ Reset
        </button>
      </div>
    </div>
  );
}

// Parent Component Holding Lifted State
export function Mod09_StudentWorkspace() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(INITIAL_CHECKLIST);

  const handleToggleItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleMarkAllDone = () => {
    setChecklist((prev) => prev.map((item) => ({ ...item, completed: true })));
  };

  const handleResetAll = () => {
    setChecklist((prev) => prev.map((item) => ({ ...item, completed: false })));
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '16px',
        alignItems: 'stretch'
      }}
    >
      <TaskChecklistPanel items={checklist} onToggleItem={handleToggleItem} />
      <ProgressGaugePanel
        items={checklist}
        onMarkAllDone={handleMarkAllDone}
        onResetAll={handleResetAll}
      />
    </div>
  );
}