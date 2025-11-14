'use client';
import { useState } from 'react';

export default function Counter({ step = 1, color = '#333' }) {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((c) => {
      const next = c + step;
      return next > 10 ? 0 : next;
    });
  }

  function reset() {
    setCount(0);
  }

  const box = {
    display: 'inline-block',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: 8,
    minWidth: 180,
  };

  const btn = {
    padding: '0.5rem 0.75rem',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  };

  return (
    <div style={box}>
      <div style={{ marginBottom: 8 }}>
        Count: <strong>{count}</strong>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={increment}
          style={{ ...btn, backgroundColor: color, color: 'white' }}
        >
          +{step}
        </button>
        <button
          onClick={reset}
          style={{ ...btn, backgroundColor: '#f1f5f9' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
