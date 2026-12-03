import { useState, useEffect, type ChangeEvent, type FormEvent, type MouseEvent } from 'react';

// ============================================================================
// DAY 2 • MODULE 10 — GRAND FINALE CAPSTONE SOLUTION
// Scenario: Personal Expense Tracker & Budget Ledger (All Day 2 Skills + F5 Persistence)
// ============================================================================

type ExpenseCategory = 'Food' | 'Travel' | 'Books' | 'Tech';
type FilterOption = 'ALL' | ExpenseCategory;

interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  createdAt: string;
}

interface ExpenseFormValues {
  title: string;
  amount: string;
  category: ExpenseCategory;
}

interface ExpenseFormErrors {
  title?: string;
  amount?: string;
}

const STORAGE_KEY = 'sjbit_day2_mod10_expenses_v1';

const DEFAULT_EXPENSES: ExpenseItem[] = [
  {
    id: 'exp-101',
    title: 'React & TypeScript Handbook',
    amount: 650,
    category: 'Books',
    createdAt: 'Today'
  },
  {
    id: 'exp-102',
    title: 'Campus Canteen Lunch & Coffee',
    amount: 140,
    category: 'Food',
    createdAt: 'Today'
  },
  {
    id: 'exp-103',
    title: 'Kengeri Metro Smart Card Top-up',
    amount: 300,
    category: 'Travel',
    createdAt: 'Yesterday'
  }
];

const CATEGORY_STYLES: Record<ExpenseCategory, { bg: string; text: string; icon: string }> = {
  Food: { bg: '#fef3c7', text: '#b45309', icon: '🍔' },
  Travel: { bg: '#e0f2fe', text: '#0369a1', icon: '🚇' },
  Books: { bg: '#ede9fe', text: '#6d28d9', icon: '📚' },
  Tech: { bg: '#dcfce7', text: '#15803d', icon: '💻' }
};

function validateExpense(values: ExpenseFormValues): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};
  if (values.title.trim().length < 2) {
    errors.title = 'Enter an expense title (at least 2 non-space characters).';
  }
  const parsed = Number(values.amount);
  if (!values.amount.trim() || Number.isNaN(parsed) || parsed <= 0) {
    errors.amount = 'Enter a valid amount greater than ₹0.';
  }
  return errors;
}

// Reusable Child Component with Typed Props & e.stopPropagation()
function ExpenseRowItem({
  expense,
  isSelected,
  onSelect,
  onDelete
}: {
  expense: ExpenseItem;
  isSelected: boolean;
  onSelect: (item: ExpenseItem) => void;
  onDelete: (e: MouseEvent<HTMLButtonElement>, id: string) => void;
}) {
  const badge = CATEGORY_STYLES[expense.category];

  return (
    <div
      onClick={() => onSelect(expense)}
      style={{
        backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
        border: `1.5px solid ${isSelected ? '#3b82f6' : '#e2e8f0'}`,
        borderRadius: '12px',
        padding: '12px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        cursor: 'pointer',
        transition: 'all 0.15s ease'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            backgroundColor: badge.bg,
            color: badge.text,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            flexShrink: 0
          }}
        >
          {badge.icon}
        </div>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
            {expense.title}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '3px' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '999px',
                backgroundColor: badge.bg,
                color: badge.text
              }}
            >
              {expense.category}
            </span>
            <span style={{ fontSize: '11.5px', color: '#64748b' }}>{expense.createdAt}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            fontSize: '15px',
            fontWeight: 800,
            fontFamily: 'Consolas, monospace',
            color: '#0f172a'
          }}
        >
          ₹{expense.amount.toLocaleString('en-IN')}
        </div>

        {/* Stop Propagation so deleting does NOT select/inspect the row */}
        <button
          type="button"
          onClick={(e) => onDelete(e, expense.id)}
          style={{
            padding: '6px 10px',
            borderRadius: '8px',
            border: '1px solid #fecaca',
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

// Main Capstone Component
export function Mod10_StudentWorkspace() {
  // Hydrate initial state from localStorage so F5 preserves entries
  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ExpenseItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to default seed data if storage is unavailable
    }
    return DEFAULT_EXPENSES;
  });

  const [form, setForm] = useState<ExpenseFormValues>({
    title: '',
    amount: '',
    category: 'Food'
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<FilterOption>('ALL');
  const [inspectedItem, setInspectedItem] = useState<ExpenseItem | null>(null);

  // Sync expenses to localStorage automatically whenever `expenses` updates
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Ignore storage quota errors
    }
  }, [expenses]);

  const errors = validateExpense(form);
  const isFormValid = Object.keys(errors).length === 0;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleAddExpense = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ title: true, amount: true });

    if (!isFormValid) return;

    const newItem: ExpenseItem = {
      id: `exp-${Date.now()}`,
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      createdAt: 'Just now'
    };

    setExpenses((prev) => [newItem, ...prev]);
    setForm({ title: '', amount: '', category: 'Food' });
    setTouched({});
  };

  const handleDeleteExpense = (e: MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    if (inspectedItem?.id === id) {
      setInspectedItem(null);
    }
  };

  const handleResetDemo = () => {
    setExpenses(DEFAULT_EXPENSES);
    setActiveTab('ALL');
    setInspectedItem(null);
    setForm({ title: '', amount: '', category: 'Food' });
    setTouched({});
  };

  const filteredExpenses = expenses.filter(
    (item) => activeTab === 'ALL' || item.category === activeTab
  );

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const filteredTotal = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Top Fintech Ledger Summary Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f766e 100%)',
          color: '#ffffff',
          borderRadius: '14px',
          padding: '18px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#5eead4',
              textTransform: 'uppercase'
            }}
          >
            💳 Personal Expense Tracker • LocalStorage Synced (Press F5 to Test!)
          </div>
          <div style={{ fontSize: '26px', fontWeight: 800, marginTop: '4px' }}>
            Total Spent: ₹{totalSpent.toLocaleString('en-IN')}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              padding: '8px 14px',
              borderRadius: '10px',
              textAlign: 'right'
            }}
          >
            <div style={{ fontSize: '11px', color: '#cbd5e1' }}>
              {activeTab === 'ALL' ? 'All Entries' : `${activeTab} Subtotal`}
            </div>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#fde047' }}>
              ₹{filteredTotal.toLocaleString('en-IN')} ({filteredExpenses.length})
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            style={{
              padding: '9px 12px',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              backgroundColor: 'rgba(15, 23, 42, 0.5)',
              color: '#f8fafc',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            🔄 Reset Demo
          </button>
        </div>
      </div>

      {/* Main Two-Column Capstone Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '16px',
          alignItems: 'start'
        }}
      >
        {/* Left: Controlled & Validated Expense Form */}
        <form
          onSubmit={handleAddExpense}
          style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '14px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
            ➕ Log New Expense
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
              Expense Description
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleInputChange}
              placeholder="e.g. Lab Printouts & Binding"
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: `2px solid ${touched.title ? (errors.title ? '#dc2626' : '#16a34a') : '#94a3b8'
                  }`,
                fontSize: '13.5px',
                boxSizing: 'border-box',
                outline: 'none'
              }}
            />
            {touched.title && errors.title && (
              <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
                ❌ {errors.title}
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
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
                Amount (₹)
              </label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleInputChange}
                placeholder="e.g. 250"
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
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '9px 10px',
                  borderRadius: '8px',
                  border: '2px solid #94a3b8',
                  backgroundColor: '#ffffff',
                  fontSize: '13.5px',
                  boxSizing: 'border-box'
                }}
              >
                <option value="Food">🍔 Food</option>
                <option value="Travel">🚇 Travel</option>
                <option value="Books">📚 Books</option>
                <option value="Tech">💻 Tech</option>
              </select>
            </div>
          </div>

          {touched.amount && errors.amount && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700 }}>
              ❌ {errors.amount}
            </div>
          )}

          <button
            type="submit"
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: isFormValid ? '#0d9488' : '#2563eb',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            {isFormValid ? '💾 Save Expense to LocalStorage' : 'Add Expense'}
          </button>

          {/* Inspected Row Preview */}
          <div
            style={{
              marginTop: '4px',
              padding: '10px 12px',
              borderRadius: '10px',
              backgroundColor: '#ffffff',
              border: '1px dashed #94a3b8',
              fontSize: '12.5px',
              color: '#334155'
            }}
          >
            <strong>🔍 Selected Row Inspector:</strong>{' '}
            {inspectedItem
              ? `${inspectedItem.title} — ₹${inspectedItem.amount} (${inspectedItem.category})`
              : 'Click any expense row on the right (Delete stops propagation!)'}
          </div>
        </form>

        {/* Right: Category Filter Tabs & Dynamic Expense Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(['ALL', 'Food', 'Travel', 'Books', 'Tech'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: activeTab === tab ? '#0f172a' : '#ffffff',
                  color: activeTab === tab ? '#ffffff' : '#334155',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Conditional Empty State vs Filtered Expense Cards */}
          {filteredExpenses.length === 0 ? (
            <div
              style={{
                padding: '28px 18px',
                textAlign: 'center',
                backgroundColor: '#fffbeb',
                border: '1.5px dashed #f59e0b',
                borderRadius: '12px',
                color: '#92400e',
                fontWeight: 700,
                fontSize: '13.5px'
              }}
            >
              📭 No expenses recorded under <strong>{activeTab}</strong> yet. Add one on the left!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {filteredExpenses.map((expense) => (
                <ExpenseRowItem
                  key={expense.id}
                  expense={expense}
                  isSelected={inspectedItem?.id === expense.id}
                  onSelect={(item) => setInspectedItem(item)}
                  onDelete={handleDeleteExpense}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}