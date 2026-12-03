import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 03 — STUDENT WORKSPACE SOLUTION
// Scenario: SJBIT College Bus Passenger Counter & Activity Log
// ============================================================================

interface BusState {
  passengers: number;
  stopsCompleted: number;
}

export const Mod03_StudentWorkspace: React.FC = () => {
  // 1. Object State
  const [busState, setBusState] = useState<BusState>({
    passengers: 12,
    stopsCompleted: 2
  });

  // 2. Array State
  const [logs, setLogs] = useState<string[]>([
    '🚌 Route 42 Started: 12 students onboard'
  ]);

  // Immutable array update (prepends new entry, keeps latest 6 items)
  const addLog = (entry: string) => {
    setLogs((prev) => [entry, ...prev.slice(0, 5)]);
  };

  // +1 Single Boarding (Immutable object update)
  const handleSingleBoard = () => {
    setBusState((prev) => ({
      ...prev,
      passengers: prev.passengers + 1,
      stopsCompleted: prev.stopsCompleted + 1
    }));
    addLog('🧑 +1 Student boarded at Kengeri Gate');
  };

  // +3 Group Boarding Batch (3 chained functional updaters -> adds +3)
  const handleGroupBatch = () => {
    setBusState((prev) => ({ ...prev, passengers: prev.passengers + 1 }));
    setBusState((prev) => ({ ...prev, passengers: prev.passengers + 1 }));
    setBusState((prev) => ({
      ...prev,
      passengers: prev.passengers + 1,
      stopsCompleted: prev.stopsCompleted + 1
    }));
    addLog('👥 +3 Group Batch boarded (3x functional updaters)');
  };

  // -1 Passenger Exit (Prevents going below 0)
  const handleExit = () => {
    setBusState((prev) => {
      if (prev.passengers <= 0) return prev;
      return {
        ...prev,
        passengers: prev.passengers - 1,
        stopsCompleted: prev.stopsCompleted + 1
      };
    });
    addLog('🚪 -1 Student exited at Campus Main Block');
  };

  // Reset State
  const handleReset = () => {
    setBusState({ passengers: 0, stopsCompleted: 0 });
    setLogs(['🔄 Bus Route Reset: 0 passengers onboard']);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Live Bus Status Banner */}
      <div
        style={{
          backgroundColor: '#1e1b4b',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '18px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '12px', color: '#a5b4fc', fontWeight: 800, textTransform: 'uppercase' }}>
            🚌 SJBIT Campus Shuttle — Live Occupancy
          </div>
          <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '4px' }}>
            {busState.passengers} <span style={{ fontSize: '16px', fontWeight: 500, color: '#c7d2fe' }}>Passengers</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Stops Logged</div>
          <div style={{ fontSize: '22px', fontWeight: 800, color: '#38bdf8' }}>
            {busState.stopsCompleted}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={handleSingleBoard}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          🧑 +1 Boarding
        </button>

        <button
          onClick={handleGroupBatch}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#16a34a',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          👥 +3 Group Batch (Functional x3)
        </button>

        <button
          onClick={handleExit}
          disabled={busState.passengers <= 0}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: busState.passengers <= 0 ? '#cbd5e1' : '#dc2626',
            color: '#fff',
            fontWeight: 700,
            fontSize: '13px',
            cursor: busState.passengers <= 0 ? 'not-allowed' : 'pointer'
          }}
        >
          🚪 -1 Exit
        </button>

        <button
          onClick={handleReset}
          style={{
            padding: '9px 15px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#fff',
            color: '#334155',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Immutable Activity Log */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '14px 16px'
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '8px' }}>
          📋 Shuttle Activity Feed (Updated via <code>[newEntry, ...prev]</code>):
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {logs.map((item, index) => (
            <div
              key={index}
              style={{
                fontSize: '13px',
                color: '#1e293b',
                backgroundColor: '#fff',
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid #e2e8f0'
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
