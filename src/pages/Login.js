import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/authContext';

export default function Login(){
  const { login, continueAsGuest } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const onLogin = () => {
    setErr('');
    try{
      login({email, password});
      nav('/home');
    }catch(e){ setErr(e.message); }
  };

  const onGuest = () => {
    continueAsGuest();
    nav('/home');
  }

  return (
    <div className="container section">
      <div className="card" style={{maxWidth:520, margin:'0 auto'}}>
        <form className="form" onSubmit={e=>e.preventDefault()}>
          <h2>Welcome Back</h2>
          {err && <div style={{color:'crimson'}}>{err}</div>}
          <input className="input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <label className="checkbox"><input type="checkbox" /> Remember me</label>
          <button className="btn block" type="button" onClick={onLogin}>Login</button>
          <button className="btn ghost block" type="button" onClick={onGuest}>Continue as Guest</button>
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        </form>
      </div>
    </div>
  );
}
