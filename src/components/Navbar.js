import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from './cartContext';
import { useAuth } from './authContext';

export default function Navbar(){
  const { items } = useCart();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(false);
  const nav = useNavigate();
  const loc = useLocation();

  useEffect(()=>{ document.body.classList.toggle('dark', dark); },[dark]);

  const onSearch = (e) => {
    e.preventDefault();
    nav(`/products?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/home">CasaVista</Link>
        <form onSubmit={onSearch} className="nav-search">
          <input className="input" placeholder="Search decor, lighting, rugs..." value={query} onChange={e=>setQuery(e.target.value)} />
          <button className="btn hide-sm">Search</button>
        </form>
        <div className="nav-links">
          <Link className="btn ghost hide-sm" to="/products">Shop</Link>
          <div className="icon-btn" onClick={()=>setDark(d => !d)} title="Toggle theme">🌓</div>
          <Link className="icon-btn" to="/cart" aria-label="Cart">🛒
            <span style={{marginLeft:6,fontSize:12,fontWeight:700}}>{items.length}</span>
          </Link>
          <div className="hide-sm" style={{display:'flex', alignItems:'center', gap:8}}>
            {user ? (
              <>
                <span style={{color:'var(--muted)', fontSize:14}}>{user.guest ? 'Guest' : (user.name || user.email)}</span>
                <button className="btn ghost" onClick={()=>logout()}>Logout</button>
              </>
            ) : (
              <Link className="btn ghost" to="/login">Login</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
