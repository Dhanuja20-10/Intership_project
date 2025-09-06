import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../data/products';
import Rating from '../components/Rating';
import { useCart } from '../components/cartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const product = useMemo(
    () => products.find(p => String(p.id) === String(id)),
    [id]
  );

  // If no product is found → show fallback
  if (!product) {
    return (
      <div className="container section">
        <h2>Product not found</h2>
        <Link to="/products" className="btn">Back to Products</Link>
      </div>
    );
  }

  // Fallback image if product.images is missing
  const hasImages = product.images && product.images.length > 0;
  const [main, setMain] = useState(hasImages ? product.images[0] : product.image);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container section">
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        
        {/* LEFT */}
        <div>
          <div className="card" style={{ overflow: 'hidden' }}>
            <img 
              src={main} 
              alt={product.title} 
              style={{ width: '100%', borderRadius: 12 }} 
            />
          </div>

          {hasImages && (
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              {product.images.map((img, i) => (
                <img
                  key={i}
                  onClick={() => setMain(img)}
                  src={img}
                  alt={`Thumb ${i}`}
                  style={{
                    width: 90,
                    height: 70,
                    objectFit: 'cover',
                    borderRadius: 8,
                    cursor: 'pointer',
                    border: `2px solid ${main === img ? 'var(--primary)' : 'var(--border)'}`
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div>
          <h2>{product.title}</h2>
          <Rating value={product.rating} />
          <p style={{ color: 'var(--muted)' }}>{product.description}</p>
          <div className="price" style={{ margin: '12px 0' }}>
            ₹ {product.price.toLocaleString()}
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '10px 0' }}>
            <label>Qty</label>
            <input
              className="input"
              style={{ width: 90 }}
              type="number"
              min="1"
              value={qty}
              onChange={e => setQty(Number(e.target.value))}
            />
            <button className="btn" onClick={() => addToCart(product, qty)}>
              Add to Cart
            </button>
          </div>

          {/* Related Products */}
          <div style={{ marginTop: 20 }}>
            <h3>Related Products</h3>
            <div className="grid cols-2" style={{ marginTop: 10 }}>
              {related.map(r => (
                <Link key={r.id} to={`/product/${r.id}`} className="card" style={{ padding: 10 }}>
                  <img
                    src={r.images && r.images[0] ? r.images[0] : r.image}
                    alt={r.title}
                    style={{ borderRadius: 8, width: '100%' }}
                  />
                  <div style={{ padding: '6px 2px 2px' }}>{r.title}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
