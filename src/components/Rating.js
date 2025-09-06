import React from 'react';
export default function Rating({ value=4 }){
  const stars = Array.from({length:5}, (_,i)=> i < Math.round(value));
  return <div className="stars" aria-label={`Rating ${value} of 5`}>{stars.map((f,i)=>(<span key={i}>{f?'★':'☆'}</span>))}</div>
}
