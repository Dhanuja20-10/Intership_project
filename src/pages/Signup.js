import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/authContext';

export default function Signup(){
  const { signup, continueAsGuest } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [err, setErr] = useState('');

  const onSignup = () => {
    setErr('');
    if(password !== confirm){ setErr('Passwords do not match.'); return; }
    try{
      signup({name, email, password});
      nav('/home');
    }catch(e){ setErr(e.message); }
  };

  const onGuest = () => { continueAsGuest(); nav('/home'); };

  return (
    <div className="container section">
      <div className="card" style={{maxWidth:520, margin:'0 auto'}}>
        <form className="form" onSubmit={e=>e.preventDefault()}>
          <h2>Create Account</h2>
          {err && <div style={{color:'crimson'}}>{err}</div>}
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <input className="input" type="password" placeholder="Confirm Password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
          <button className="btn block" type="button" onClick={onSignup}>Sign Up</button>
          <button className="btn ghost block" type="button" onClick={onGuest}>Continue as Guest</button>
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
}
