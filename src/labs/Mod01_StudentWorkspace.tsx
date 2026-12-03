import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 01 — STUDENT TASK WORKSPACE
// Scenario: SJBIT College Canteen Order App
// Demonstrates: JSX, Typed Props, {children} Composition, Add/Update/Remove State
// ============================================================================

interface MenuItem {
  id: number;
  name: string;
  price: number;
  emoji: string;
  available: boolean;
}

interface OrderItem extends MenuItem {
  quantity: number;
}

const CANTEEN_MENU: MenuItem[] = [
  { id: 1, name: 'Masala Dosa', price: 50, emoji: '🥞', available: true },
  { id: 2, name: 'Veg Biryani', price: 90, emoji: '🍛', available: true },
  { id: 3, name: 'Cold Coffee', price: 60, emoji: '🧋', available: true },
  { id: 4, name: 'Samosa Combo', price: 40, emoji: '🥟', available: false }
];

const MenuItemCard: React.FC<{
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  children?: React.ReactNode;
}> = ({ item, onAdd, children }) => {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px'
      }}
    >
      <div>
        <div style={{ fontSize: '28px', marginBottom: '6px' }}>{item.emoji}</div>
        <strong style={{ fontSize: '16px', color: '#0f172a', display: 'block' }}>
          {item.name}
        </strong>
        <div style={{ fontSize: '18px', fontWeight: 800, color: '#2563eb', marginTop: '4px' }}>
          ₹{item.price}
        </div>
        {children && (
          <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
            {children}
          </div>
        )}
      </div>

      <button
        onClick={() => onAdd(item)}
        disabled={!item.available}
        style={{
          padding: '9px 14px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: item.available ? '#16a34a' : '#cbd5e1',
          color: item.available ? '#ffffff' : '#64748b',
          fontWeight: 700,
          fontSize: '13px',
          cursor: item.available ? 'pointer' : 'not-allowed'
        }}
      >
        {item.available ? '+ Add to Order' : 'Sold Out'}
      </button>
    </div>
  );
};

export const Mod01_StudentWorkspace: React.FC = () => {
  const [order, setOrder] = useState<OrderItem[]>([]);

  const handleAddToOrder = (item: MenuItem) => {
    setOrder((prevOrder) => {
      const existing = prevOrder.find((entry) => entry.id === item.id);
      if (existing) {
        return prevOrder.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prevOrder, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: number, change: number) => {
    setOrder((prevOrder) =>
      prevOrder
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + change } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: number) => {
    setOrder((prevOrder) => prevOrder.filter((entry) => entry.id !== id));
  };

  const totalItems = order.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = order.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const studentDiscount = Math.round(subtotal * 0.1);
  const totalPrice = subtotal - studentDiscount;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Canteen Menu Grid */}
      <div>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 800 }}>
          🍽️ College Canteen Menu ({CANTEEN_MENU.length} Items)
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '14px'
          }}
        >
          {CANTEEN_MENU.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onAdd={handleAddToOrder}
            >
              {item.available ? '✅ Freshly Prepared' : '⏳ Back at 4:00 PM'}
            </MenuItemCard>
          ))}
        </div>
      </div>

      {/* Live Order Summary */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '2px solid #0f172a',
          borderRadius: '12px',
          padding: '18px 20px'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
            flexWrap: 'wrap',
            gap: '10px'
          }}
        >
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
            🧾 Your Order ({totalItems} items)
          </h3>
          <div style={{ textAlign: 'right' }}>
            {subtotal > 0 && (
              <div style={{ fontSize: '12.5px', color: '#475569' }}>
                Subtotal: ₹{subtotal} • 10% Student Discount: -₹{studentDiscount}
              </div>
            )}
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#16a34a' }}>
              Total: ₹{totalPrice}
            </div>
          </div>
        </div>

        {order.length === 0 ? (
          <div style={{ color: '#64748b', fontSize: '13.5px' }}>
            Order is empty. Click <strong>+ Add to Order</strong> on any menu item above!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {order.map((entry) => (
              <div
                key={entry.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '10px 14px'
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '14px' }}>
                  {entry.emoji} {entry.name} — ₹{entry.price * entry.quantity}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => handleUpdateQty(entry.id, -1)}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#fff',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  <strong style={{ minWidth: '20px', textAlign: 'center' }}>{entry.quantity}</strong>
                  <button
                    onClick={() => handleUpdateQty(entry.id, 1)}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#fff',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => handleRemoveItem(entry.id)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
