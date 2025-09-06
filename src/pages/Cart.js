import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../components/cartContext';
import { useAuth } from '../components/authContext';

export default function Cart(){
  const { items, updateQty, removeFromCart, total } = useCart();
  const { isGuest, isLoggedIn } = useAuth();
  const nav = useNavigate();

  return (
    <div className="container section">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Continue shopping</Link></p>
      ) : (
        <div className="grid" style={{gridTemplateColumns:'2fr 1fr', gap:20}}>
          <div className="card" style={{padding:16}}>
            {items.map(i => (
              <div key={i.id} style={{display:'grid', gridTemplateColumns:'80px 1fr 110px 80px 40px', gap:10, alignItems:'center', padding:'10px 0', borderBottom:'1px solid var(--border)'}}>
                <img src={i.image} alt={i.title} style={{width:80, height:60, objectFit:'cover', borderRadius:8}}/>
                <div>{i.title}</div>
                <div>₹ {(i.price).toLocaleString()}</div>
                <input className="input" type="number" min="1" value={i.qty} onChange={e=>updateQty(i.id, Number(e.target.value))} />
                <button className="icon-btn" onClick={()=>removeFromCart(i.id)} title="Remove">✕</button>
              </div>
            ))}
          </div>
          <div>
            <div className="card" style={{padding:16}}>
              <h3>Order Summary</h3>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <span>Subtotal</span><strong>₹ {total.toLocaleString()}</strong>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', color:'var(--muted)'}}>
                <span>Shipping</span><span>Calculated at checkout</span>
              </div>
              <Link to="/checkout" className="btn" style={{marginTop:10, display:'block', textAlign:'center'}}>Checkout</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
