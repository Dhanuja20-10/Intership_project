import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container cols">
        <div>
          <div className="brand">CasaVista</div>
          <p style={{color:'var(--muted)'}}>Curated home decor for modern living.</p>
          <div style={{display:'flex', gap:10, marginTop:10}}>
            <a className="icon-btn" href="#" aria-label="Twitter">🐦</a>
            <a className="icon-btn" href="#" aria-label="Instagram">📸</a>
            <a className="icon-btn" href="#" aria-label="Pinterest">📌</a>
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <ul style={{listStyle:'none', padding:0, margin:0, color:'var(--muted)'}}>
            <li><Link to="#" >About</Link></li>
            <li><Link to="#" >Contact</Link></li>
            <li><Link to="#" >Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul style={{listStyle:'none', padding:0, margin:0, color:'var(--muted)'}}>
            <li><Link to="#" >FAQ</Link></li>
            <li><Link to="#" >Shipping</Link></li>
            <li><Link to="#" >Returns</Link></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul style={{listStyle:'none', padding:0, margin:0, color:'var(--muted)'}}>
            <li><Link to="#" >Privacy</Link></li>
            <li><Link to="#" >Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
