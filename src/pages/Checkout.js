import React, { useState } from 'react';
import { useCart } from '../components/cartContext';
import { useAuth } from '../components/authContext';
import Modal from '../components/Modal';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const { items, total } = useCart();
  const { isGuest, isLoggedIn } = useAuth();
  const [show, setShow] = useState(isGuest || !isLoggedIn);
  const nav = useNavigate();

  const closeAndRedirect = ()=>{
    setShow(false);
    nav('/login');
  };

  return (
    <div className="container section grid" style={{gridTemplateColumns:'1.4fr .6fr', gap:20}}>
      <Modal open={show} onClose={closeAndRedirect}>
        <h3>Login required</h3>
        <p style={{color:'var(--muted)'}}>Please login or signup to place your order.</p>
        <div style={{display:'flex', gap:10, marginTop:10}}>
          <button className="btn" onClick={closeAndRedirect}>Go to Login</button>
        </div>
      </Modal>

      <div className="card" style={{padding:16}}>
        <h3>Billing & Shipping</h3>
        <form className="form">
          <div className="row" style={{gridTemplateColumns:'1fr 1fr'}}>
            <input className="input" placeholder="First Name" />
            <input className="input" placeholder="Last Name" />
          </div>
          <input className="input" placeholder="Email" />
          <input className="input" placeholder="Phone" />
          <input className="input" placeholder="Address" />
          <div className="row" style={{gridTemplateColumns:'1fr 1fr 1fr'}}>
            <input className="input" placeholder="City" />
            <input className="input" placeholder="State" />
            <input className="input" placeholder="PIN Code" />
          </div>
          <button type="button" className="btn">Place Order</button>
        </form>
      </div>
      <div className="card" style={{padding:16}}>
        <h3>Order Summary</h3>
        <div>
          {items.map(i => (
            <div key={i.id} style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid var(--border)'}}>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <img src={i.image} alt="" style={{width:50, height:40, objectFit:'cover', borderRadius:6}}/>
                <div>{i.title} × {i.qty}</div>
              </div>
              <div>₹ {(i.price * i.qty).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div style={{display:'flex', justifyContent:'space-between', marginTop:10}}>
          <strong>Total</strong><strong>₹ {total.toLocaleString()}</strong>
        </div>
      </div>
    </div>
  );
}
