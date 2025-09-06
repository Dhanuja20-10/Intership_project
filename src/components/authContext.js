import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthCtx = createContext();

const USERS_KEY = 'cv_users';
const CURRENT_KEY = 'cv_current_user';

function loadUsers(){
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; }
}
function saveUsers(list){
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}
function loadCurrent(){
  try { return JSON.parse(localStorage.getItem(CURRENT_KEY)); } catch { return null; }
}
function saveCurrent(u){
  if(u) localStorage.setItem(CURRENT_KEY, JSON.stringify(u));
  else localStorage.removeItem(CURRENT_KEY);
}

export function AuthProvider({ children }){
  const [user, setUser] = useState(loadCurrent()); // {email} or {guest:true}
  const [users, setUsers] = useState(loadUsers());

  useEffect(()=>{ saveUsers(users); },[users]);
  useEffect(()=>{ saveCurrent(user); },[user]);

  const signup = ({name, email, password}) => {
    if(users.find(u=>u.email === email)) throw new Error('Email already registered.');
    const newUsers = [...users, {name, email, password}];
    setUsers(newUsers);
    setUser({ email, name });
  };
  const login = ({email, password}) => {
    const u = users.find(u=>u.email === email && u.password === password);
    if(!u) throw new Error('Invalid email or password.');
    setUser({ email: u.email, name: u.name });
  };
  const logout = () => setUser(null);
  const continueAsGuest = () => setUser({ guest:true });

  const value = { user, users, signup, login, logout, continueAsGuest, isGuest: !!user?.guest, isLoggedIn: !!(user && !user.guest) };
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
