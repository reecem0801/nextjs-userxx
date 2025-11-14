'use client';
import { useEffect, useMemo, useState } from 'react';

export default function Store() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setProducts(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return products.filter((p) => p.title.toLowerCase().includes(q));
  }, [products, search]);

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title"
          aria-label="Search products by title"
          style={{ padding: '0.5rem', width: '100%', maxWidth: 420 }}
        />
      </div>

      {loading && <p>Loading products…</p>}
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}

      {!loading && !error && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th style={th}>Image</th>
                <th style={th}>Title</th>
                <th style={th}>Price ($)</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td style={td}>
                    <img src={p.image} alt={p.title} style={{ height: 60 }} />
                  </td>
                  <td style={{ ...td, minWidth: 260 }}>{p.title}</td>
                  <td style={td}>{Number(p.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const th = { textAlign: 'left', borderBottom: '2px solid #ddd', padding: '8px 6px' };
const td = { borderBottom: '1px solid #eee', padding: '8px 6px', verticalAlign: 'top' };
