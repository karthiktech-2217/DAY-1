import { useState, type ChangeEvent, type FormEvent } from 'react';

// ============================================================================
// DAY 2 • MODULE 08 — STUDENT WORKSPACE SOLUTION
// Scenario: Instant UPI Money Transfer Form (Client-Side Validation + Error State)
// ============================================================================

interface UpiFormValues {
  upiId: string;
  amount: string;
  note: string;
}

interface UpiFormErrors {
  upiId?: string;
  amount?: string;
  note?: string;
}

interface ReceiptItem {
  txnId: string;
  upiId: string;
  amount: number;
  note: string;
}

function validateTransfer(values: UpiFormValues, currentBalance: number): UpiFormErrors {
  const errors: UpiFormErrors = {};
  const trimmedUpi = values.upiId.trim();
  const numericAmount = Number(values.amount);

  // 1. Validate UPI ID (must have text before and after '@', and no spaces)
  const atIndex = trimmedUpi.indexOf('@');
  if (
    trimmedUpi.length < 5 ||
    trimmedUpi.includes(' ') ||
    atIndex <= 0 ||
    atIndex === trimmedUpi.length - 1
  ) {
    errors.upiId = 'Enter a valid UPI ID (e.g., ananya@okicici or 9876543210@ybl).';
  }

  // 2. Validate Amount (> 0 and <= wallet balance)
  if (!values.amount.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
    errors.amount = 'Enter a transfer amount greater than ₹0.';
  } else if (numericAmount > currentBalance) {
    errors.amount = `Insufficient balance (Max ₹${currentBalance.toLocaleString('en-IN')}).`;
  }

  // 3. Validate Payment Note (must be at least 2 non-space characters)
  if (values.note.trim().length < 2) {
    errors.note = 'Add a short payment remark (min 2 characters).';
  }

  return errors;
}

export function Mod08_StudentWorkspace() {
  const [balance, setBalance] = useState<number>(15000);
  const [values, setValues] = useState<UpiFormValues>({
    upiId: '',
    amount: '',
    note: ''
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [receipts, setReceipts] = useState<ReceiptItem[]>([
    {
      txnId: 'UPI-904821',
      upiId: 'sjbit.canteen@okaxis',
      amount: 120,
      note: 'Lunch Combo'
    }
  ]);

  const errors = validateTransfer(values, balance);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ upiId: true, amount: true, note: true });

    if (!isValid) return;

    const paidAmount = Number(values.amount);
    const newReceipt: ReceiptItem = {
      txnId: `UPI-${Math.floor(100000 + Math.random() * 900000)}`,
      upiId: values.upiId.trim(),
      amount: paidAmount,
      note: values.note.trim()
    };

    setBalance((prev) => prev - paidAmount);
    setReceipts((prev) => [newReceipt, ...prev]);
    setValues({ upiId: '', amount: '', note: '' });
    setTouched({});
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Top Fintech Wallet Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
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
              color: '#93c5fd',
              textTransform: 'uppercase'
            }}
          >
            💸 SJBIT Pay • Instant UPI Transfer
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '2px' }}>
            Verified Peer-to-Peer Payment
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            padding: '8px 14px',
            borderRadius: '10px',
            textAlign: 'right'
          }}
        >
          <div style={{ fontSize: '11px', color: '#bfdbfe' }}>Available Wallet Balance</div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: '#4ade80' }}>
            ₹{balance.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Main Split Grid: Validated Form on Left, Live Receipt History on Right */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '16px',
          alignItems: 'start'
        }}
      >
        {/* Left: Validated UPI Form */}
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
          {/* Field 1: UPI ID */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: '#1e293b',
                marginBottom: '4px'
              }}
            >
              Receiver UPI ID (Must contain @)
            </label>
            <input
              type="text"
              name="upiId"
              value={values.upiId}
              onChange={handleChange}
              placeholder="e.g. rohan.cse@okicici"
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: `2px solid ${touched.upiId ? (errors.upiId ? '#dc2626' : '#16a34a') : '#94a3b8'
                  }`,
                fontSize: '13.5px',
                boxSizing: 'border-box',
                outline: 'none'
              }}
            />
            {touched.upiId && errors.upiId && (
              <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
                ❌ {errors.upiId}
              </div>
            )}
            {touched.upiId && !errors.upiId && (
              <div style={{ color: '#16a34a', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
                ✓ Verified UPI Handle Format
              </div>
            )}
          </div>

          {/* Field 2: Amount */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: '#1e293b',
                marginBottom: '4px'
              }}
            >
              Amount (₹ INR — Must be &gt; 0)
            </label>
            <input
              type="number"
              name="amount"
              value={values.amount}
              onChange={handleChange}
              placeholder="e.g. 500"
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: `2px solid ${touched.amount ? (errors.amount ? '#dc2626' : '#16a34a') : '#94a3b8'
                  }`,
                fontSize: '13.5px',
                boxSizing: 'border-box',
                outline: 'none'
              }}
            />
            {touched.amount && errors.amount && (
              <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
                ❌ {errors.amount}
              </div>
            )}
            {touched.amount && !errors.amount && (
              <div style={{ color: '#16a34a', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
                ✓ Valid Transfer Amount
              </div>
            )}
          </div>

          {/* Field 3: Payment Note */}
          <div>
            <label
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 700,
                color: '#1e293b',
                marginBottom: '4px'
              }}
            >
              Payment Remark
            </label>
            <input
              type="text"
              name="note"
              value={values.note}
              onChange={handleChange}
              placeholder="e.g. Hackathon Team Split"
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: `2px solid ${touched.note ? (errors.note ? '#dc2626' : '#16a34a') : '#94a3b8'
                  }`,
                fontSize: '13.5px',
                boxSizing: 'border-box',
                outline: 'none'
              }}
            />
            {touched.note && errors.note && (
              <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
                ❌ {errors.note}
              </div>
            )}
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: isValid ? '#16a34a' : '#2563eb',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            {isValid
              ? `🚀 Send ₹${Number(values.amount).toLocaleString('en-IN')} Now`
              : 'Validate & Send Money'}
          </button>
        </form>

        {/* Right: Recent Successful UPI Receipts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#1e293b' }}>
            🧾 Recent UPI Transfer Receipts ({receipts.length}):
          </div>

          {receipts.map((item) => (
            <div
              key={item.txnId}
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderLeft: '5px solid #16a34a',
                borderRadius: '10px',
                padding: '12px 14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0f172a' }}>
                  {item.upiId}
                </div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                  📝 {item.note} •{' '}
                  <span style={{ fontFamily: 'Consolas, monospace', color: '#64748b' }}>
                    {item.txnId}
                  </span>
                </div>
              </div>

              <div
                style={{
                  fontSize: '15px',
                  fontWeight: 800,
                  color: '#16a34a',
                  backgroundColor: '#dcfce7',
                  padding: '4px 10px',
                  borderRadius: '8px'
                }}
              >
                -₹{item.amount.toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}