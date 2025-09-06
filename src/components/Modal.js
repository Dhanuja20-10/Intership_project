import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';

export default function Modal({ open, onClose, children }){
  useEffect(()=>{
    document.body.style.overflow = open ? 'hidden' : '';
    return ()=>{ document.body.style.overflow = '' }
  },[open]);

  if(!open) return null;
  return ReactDOM.createPortal(
    <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,.45)', display:'grid', placeItems:'center', zIndex:80}} onClick={onClose}>
      <div className="card" style={{width:'min(720px, 92vw)', padding:18}} onClick={e=>e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root')
  )
}
