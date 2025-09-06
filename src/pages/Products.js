import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import productsData from '../data/products';
import ProductCard from '../components/ProductCard';

const useQuery = ()=> new URLSearchParams(useLocation().search);

export default function Products(){
  const qs = useQuery();
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [search, setSearch] = useState(qs.get('q') || '');
  const [category, setCategory] = useState(qs.get('category') || 'All');

  const filtered = useMemo(()=>{
    return productsData.filter(p => {
      const okCat = category === 'All' || p.category === category;
      const okMin = !min || p.price >= Number(min);
      const okMax = !max || p.price <= Number(max);
      const okSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
      return okCat && okMin && okMax && okSearch;
    })
  },[min,max,search,category]);

  return (
    <div className="container section">
      <h2>All Products</h2>
      <div className="card" style={{padding:16, margin:'12px 0 22px'}}>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr 2fr 1fr', gap:10}}>
          <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
            {['All','Furniture','Lighting','Decor','Rugs'].map(c=>(<option key={c} value={c}>{c}</option>))}
          </select>
          <input className="input" type="number" placeholder="Min Price" value={min} onChange={e=>setMin(e.target.value)} />
          <input className="input" type="number" placeholder="Max Price" value={max} onChange={e=>setMax(e.target.value)} />
          <input className="input" placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)} />
          <button className="btn" onClick={()=>{ setMin(''); setMax(''); setCategory('All'); setSearch(''); }}>Reset</button>
        </div>
      </div>

      <div className="grid cols-4">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      {filtered.length===0 && <p style={{color:'var(--muted)'}}>No products found.</p>}
    </div>
  );
}
