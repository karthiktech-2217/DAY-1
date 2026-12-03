import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 02 — STUDENT TASK WORKSPACE
// Scenario: Campus Cab Fare Calculator
// Demonstrates: Typed Props Contracts, Destructuring Defaults, {children} Composition
// ============================================================================

interface ActionButtonProps {
  label: string;
  color?: 'blue' | 'green' | 'orange' | 'red';
  disabled?: boolean;
  onPress: () => void;
}

const BUTTON_COLORS: Record<NonNullable<ActionButtonProps['color']>, string> = {
  blue: '#2563eb',
  green: '#16a34a',
  orange: '#ea580c',
  red: '#dc2626'
};

// 1. Child Component using Props Destructuring + Default Values
const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  color = 'blue',
  disabled = false,
  onPress
}) => {
  return (
    <button
      onClick={onPress}
      disabled={disabled}
      style={{
        padding: '9px 15px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: disabled ? '#cbd5e1' : BUTTON_COLORS[color],
        color: disabled ? '#64748b' : '#ffffff',
        fontWeight: 700,
        fontSize: '13px',
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
    >
      {label}
    </button>
  );
};

// 2. Composable Container Component (Avoids Prop Drilling using {children})
const FareBox: React.FC<{
  title: string;
  totalFare: number;
  children: React.ReactNode;
}> = ({ title, totalFare, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #f1f5f9',
          paddingBottom: '10px'
        }}
      >
        <strong style={{ fontSize: '16px', color: '#0f172a' }}>🚕 {title}</strong>
        <span style={{ fontSize: '18px', fontWeight: 800, color: '#16a34a' }}>
          Total Fare: ₹{totalFare}
        </span>
      </div>
      {children}
    </div>
  );
};

// 3. Parent Component Holding State & Passing Upward Callbacks
export const Mod02_StudentWorkspace: React.FC = () => {
  const [fareItems, setFareItems] = useState<string[]>(['Base Campus Cab Ride (₹120)']);
  const [totalFare, setTotalFare] = useState<number>(120);
  const [promoApplied, setPromoApplied] = useState<boolean>(false);

  const addCharge = (label: string, amount: number) => {
    setFareItems((prev) => [...prev, `${label} (+₹${amount})`]);
    setTotalFare((prev) => prev + amount);
  };

  const applyPromo = () => {
    if (promoApplied) return;
    setFareItems((prev) => [...prev, '🎉 Student Promo Applied (-₹25)']);
    setTotalFare((prev) => Math.max(0, prev - 25));
    setPromoApplied(true);
  };

  const resetRide = () => {
    setFareItems(['Base Campus Cab Ride (₹120)']);
    setTotalFare(120);
    setPromoApplied(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <FareBox title="Cab / Auto Fare Calculator" totalFare={totalFare}>
        {/* Fare Breakdown List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {fareItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                padding: '7px 12px',
                borderRadius: '8px',
                fontSize: '13.5px',
                fontWeight: 600
              }}
            >
              • {item}
            </div>
          ))}
        </div>
        {/* Child Buttons Composed Directly Inside FareBox */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <ActionButton
            label="+ AC Upgrade (₹40)"
            color="orange"
            onPress={() => addCharge('AC Upgrade', 40)}
          />
          <ActionButton
            label="+ Extra Luggage (₹30)"
            onPress={() => addCharge('Extra Luggage', 30)}
          />
          <ActionButton
            label={promoApplied ? '✓ Promo Applied' : 'Apply ₹25 Promo'}
            color="green"
            disabled={promoApplied}
            onPress={applyPromo}
          />
          <ActionButton
            label="Reset Ride"
            color="red"
            onPress={resetRide}
          />
        </div>
      </FareBox>
    </div>
  );
};
