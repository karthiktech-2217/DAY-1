import { useState, useEffect } from 'react';

// ============================================================================
// DAY 2 • MODULE 06 — STUDENT WORKSPACE SOLUTION
// Scenario: Analog Countdown Exam Watch (useEffect + Cleanup + Tab Title Sync)
// ============================================================================

const INITIAL_SECONDS = 60;
const DIAL_TICKS = Array.from({ length: 60 }, (_, index) => index);

export function Mod06_StudentWorkspace() {
  const [secondsLeft, setSecondsLeft] = useState<number>(INITIAL_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [cleanupCount, setCleanupCount] = useState<number>(0);

  // Effect 1: Countdown interval with mandatory cleanup
  useEffect(() => {
    if (!isRunning) return;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup prevents stacked intervals on Pause/Reset/Unmount
    return () => {
      window.clearInterval(timerId);
      setCleanupCount((count) => count + 1);
    };
  }, [isRunning]);

  // Effect 2: Sync live countdown to browser tab title
  useEffect(() => {
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');

    if (secondsLeft === 0) {
      document.title = '🔔 Time Up! — Exam Watch';
    } else if (isRunning) {
      document.title = `⏳ ${mins}:${secs} — Exam Watch`;
    } else {
      document.title = 'SJBIT Day 2 Labs';
    }

    return () => {
      document.title = 'SJBIT Day 2 Labs';
    };
  }, [secondsLeft, isRunning]);

  const handleToggle = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(INITIAL_SECONDS);
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(INITIAL_SECONDS);
  };

  // Analog hand angles (60s full rotation = 360deg -> 6deg per second)
  const secondAngle = (secondsLeft % 60) * 6;
  const minuteAngle = (secondsLeft / 60) * 30;
  const isLowTime = secondsLeft <= 10 && secondsLeft > 0;

  const formattedMins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const formattedSecs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 100%)',
        borderRadius: '16px',
        padding: '24px',
        color: '#f8fafc',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '24px',
        border: '1px solid #334155',
        boxShadow: '0 10px 25px rgba(15, 23, 42, 0.25)'
      }}
    >
      {/* Left Side: Realistic Analog Watch Face */}
      <div
        style={{
          position: 'relative',
          width: '220px',
          height: '220px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #1e293b 0%, #090d16 85%)',
          border: `6px solid ${isLowTime ? '#ef4444' : '#d4af37'}`,
          boxShadow: isLowTime
            ? '0 0 24px rgba(239, 68, 68, 0.5), inset 0 0 18px rgba(0,0,0,0.8)'
            : '0 8px 20px rgba(0, 0, 0, 0.6), inset 0 0 18px rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease'
        }}
      >
        {/* 60 Minute/Second Bezel Ticks */}
        {DIAL_TICKS.map((tick) => {
          const isMajor = tick % 5 === 0;
          return (
            <div
              key={tick}
              style={{
                position: 'absolute',
                top: '6px',
                left: '50%',
                width: isMajor ? '2.5px' : '1px',
                height: isMajor ? '11px' : '6px',
                backgroundColor: isMajor ? '#f8fafc' : '#64748b',
                transformOrigin: '50% 98px',
                transform: `translateX(-50%) rotate(${tick * 6}deg)`
              }}
            />
          );
        })}

        {/* Cardinal Watch Numbers */}
        <span style={{ position: 'absolute', top: '20px', fontSize: '13px', fontWeight: 800, color: '#e2e8f0' }}>
          60
        </span>
        <span style={{ position: 'absolute', right: '22px', fontSize: '13px', fontWeight: 800, color: '#e2e8f0' }}>
          15
        </span>
        <span style={{ position: 'absolute', bottom: '20px', fontSize: '13px', fontWeight: 800, color: '#e2e8f0' }}>
          30
        </span>
        <span style={{ position: 'absolute', left: '22px', fontSize: '13px', fontWeight: 800, color: '#e2e8f0' }}>
          45
        </span>

        {/* Sub-dial Digital Readout inside Watch */}
        <div
          style={{
            position: 'absolute',
            bottom: '54px',
            padding: '2px 8px',
            borderRadius: '4px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid #334155',
            fontFamily: 'Consolas, monospace',
            fontSize: '12px',
            fontWeight: 700,
            color: isLowTime ? '#f87171' : '#38bdf8'
          }}
        >
          {formattedMins}:{formattedSecs}
        </div>

        {/* Watch Brand Label */}
        <div
          style={{
            position: 'absolute',
            top: '56px',
            fontSize: '9px',
            letterSpacing: '0.16em',
            fontWeight: 800,
            color: '#94a3b8',
            textTransform: 'uppercase'
          }}
        >
          SJBIT CHRONO
        </div>

        {/* Minute Progress Hand (Gold) */}
        <div
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            width: '4px',
            height: '54px',
            backgroundColor: '#fbbf24',
            borderRadius: '4px',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${minuteAngle}deg)`,
            transition: 'transform 0.3s cubic-bezier(0.4, 2.08, 0.55, 0.44)'
          }}
        />

        {/* Sweeping Second Hand (Red) */}
        <div
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            width: '2px',
            height: '78px',
            backgroundColor: '#ef4444',
            borderRadius: '2px',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${secondAngle}deg)`,
            transition: 'transform 0.2s cubic-bezier(0.4, 2.08, 0.55, 0.44)'
          }}
        />

        {/* Center Watch Pin */}
        <div
          style={{
            position: 'absolute',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: '#d4af37',
            border: '2px solid #0f172a',
            zIndex: 5
          }}
        />
      </div>

      {/* Right Side: Controls & Effect Telemetry */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '340px' }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            ⌚ Analog Countdown Exam Watch
          </div>
          <h3 style={{ margin: '4px 0', fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>
            {secondsLeft === 0
              ? '🔔 Time Up! Exam Submitted'
              : isRunning
                ? 'Watch Running — Tab Synced'
                : 'Ready to Start 60s Sprint'}
          </h3>
          <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8', lineHeight: 1.5 }}>
            Watch the red second hand sweep backward as <code>useEffect</code> ticks down and updates your browser tab title.
          </p>
        </div>

        {/* Status Pill */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid #334155',
            borderRadius: '10px',
            padding: '10px 14px',
            fontSize: '12.5px'
          }}
        >
          <span style={{ color: '#cbd5e1' }}>Interval Cleanups Run:</span>
          <strong style={{ color: '#4ade80', fontFamily: 'Consolas, monospace' }}>
            {cleanupCount}x cleared
          </strong>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleToggle}
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: isRunning ? '#f59e0b' : '#10b981',
              color: '#0f172a',
              fontWeight: 800,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            {secondsLeft === 0
              ? '↻ Restart 60s'
              : isRunning
                ? '⏸ Pause Watch'
                : '▶ Start Watch'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #475569',
              backgroundColor: '#1e293b',
              color: '#e2e8f0',
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            🔄 Reset
          </button>
        </div>
      </div>
    </div>
  );
}
