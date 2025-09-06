// import React from 'react';
// import { Link } from 'react-router-dom';
// import products from '../data/products';
// import ProductCard from '../components/ProductCard';
// import Rating from '../components/Rating';

// const featured = products.slice(0,6);
// const categories = ['Furniture','Lighting','Decor','Rugs'];

// export default function Home(){
//   return (
//     <div>
//       <section className="section container hero">
//         <div>
//           <div className="badge">New Season</div>
//           <h1 style={{fontSize:42, margin:'10px 0'}}>Make Your Home <span style={{color:'var(--primary)'}}>Feel Like You</span></h1>
//           <p style={{color:'var(--muted)'}}>Discover elegant furniture, cozy lighting, and artisanal decor. Handpicked collections to elevate every room.</p>
//           <div style={{display:'flex', gap:12, marginTop:14}}>
//             <Link to="/products" className="btn">Shop Now</Link>
//             <a href="#featured" className="btn ghost">Browse Featured</a>
//           </div>
//         </div>
//         <div className="hero-banner card">
//           <img src="/images/hero_livingroom.jpg" alt="Modern living room" />
//           <div className="hero-overlay"></div>
//         </div>
//       </section>

//       <section id="featured" className="section container">
//         <h2>Featured Products</h2>
//         <div className="grid cols-4" style={{marginTop:16}}>
//           {featured.map(p => <ProductCard key={p.id} product={p} />)}
//         </div>
//       </section>

//       <section className="section container">
//         <h2>Shop by Category</h2>
//         <div className="grid cols-4" style={{marginTop:16}}>
//           {categories.map((c,i)=>(
//             <Link key={i} to={`/products?category=${encodeURIComponent(c)}`} className="card" style={{padding:18}}>
//               <img src={`/images/category_${c.toLowerCase()}.jpg`} alt={c} style={{borderRadius:10, marginBottom:8}}/>
//               <h3 style={{margin:'6px 0'}}>{c}</h3>
//               <p style={{color:'var(--muted)'}}>Explore {c.toLowerCase()} essentials</p>
//             </Link>
//           ))}
//         </div>
//       </section>

//       <section className="section container">
//         <h2>What Our Customers Say</h2>
//         <div className="testimonials">
//           {[
//             {name:'Aditi', text:'Beautiful quality and super fast delivery!', rating:5},
//             {name:'Rahul', text:'The rug transformed my living room.', rating:4.5},
//             {name:'Maya', text:'Stylish designs at great prices.', rating:5}
//           ].map((t,i)=>(
//             <div key={i} className="testimonial card">
//               <div style={{display:'flex', alignItems:'center', gap:10}}>
//                 <div className="icon-btn" aria-hidden>🙂</div>
//                 <strong>{t.name}</strong>
//               </div>
//               <p style={{color:'var(--muted)'}}>{t.text}</p>
//               <Rating value={t.rating} />
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="section container card" style={{display:'grid', gridTemplateColumns:'1.2fr .8fr', padding:22, gap:16}}>
//         <div>
//           <h3>Join Our Newsletter</h3>
//           <p style={{color:'var(--muted)'}}>Be the first to know about new arrivals and exclusive offers.</p>
//           <div style={{display:'flex', gap:8, marginTop:10}}>
//             <input className="input" placeholder="Enter your email" />
//             <button className="btn">Subscribe</button>
//           </div>
//         </div>
//         <img src="/images/newsletter_banner.jpg" alt="Decor vibe" style={{borderRadius:12}}/>
//       </section>
//     </div>
//   );
// }



import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import Rating from '../components/Rating';

const featured = products.slice(0,6);
const categories = ['Furniture','Lighting','Decor','Rugs'];

export default function Home(){
  return (
    <div>
      {/* HERO */}
      <section className="section container hero">
        <div>
          <div className="badge">New Season</div>
          <h1 style={{fontSize:42, margin:'10px 0'}}>
            Make Your Home <span style={{color:'var(--primary)'}}>Feel Like You</span>
          </h1>
          <p style={{color:'var(--muted)'}}>
            Discover elegant furniture, cozy lighting, and artisanal decor. Handpicked collections to elevate every room.
          </p>
          <div style={{display:'flex', gap:12, marginTop:14}}>
            <Link to="/products" className="btn">Shop Now</Link>
            <a href="#featured" className="btn ghost">Browse Featured</a>
          </div>
        </div>
        <div className="hero-banner card">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" 
            alt="Modern living room" 
          />
          <div className="hero-overlay"></div>
        </div>
      </section>

      {/* FEATURED */}
      <section id="featured" className="section container">
        <h2>Featured Products</h2>
        <div className="grid cols-4" style={{marginTop:16}}>
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section container">
        <h2>Shop by Category</h2>
        <div className="grid cols-4" style={{marginTop:16}}>
          {categories.map((c,i)=>(
            <Link 
              key={i} 
              to={`/products?category=${encodeURIComponent(c)}`} 
              className="card" 
              style={{padding:18}}
            >
              <img 
                src={
                  c === 'Furniture'
                    ? "https://images.unsplash.com/photo-1616628182501-7a239d4a2f5e"
                    : c === 'Lighting'
                    ? "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
                    : c === 'Decor'
                    ? "https://images.unsplash.com/photo-1524758631624-e2822e304c36"
                    : "https://images.unsplash.com/photo-1616627988039-bec1b4f8e69a"
                }
                alt={c} 
                style={{borderRadius:10, marginBottom:8}}
              />
              <h3 style={{margin:'6px 0'}}>{c}</h3>
              <p style={{color:'var(--muted)'}}>Explore {c.toLowerCase()} essentials</p>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section container">
        <h2>What Our Customers Say</h2>
        <div className="testimonials">
          {[
            {name:'Aditi', text:'Beautiful quality and super fast delivery!', rating:5},
            {name:'Rahul', text:'The rug transformed my living room.', rating:4.5},
            {name:'Maya', text:'Stylish designs at great prices.', rating:5}
          ].map((t,i)=>(
            <div key={i} className="testimonial card">
              <div style={{display:'flex', alignItems:'center', gap:10}}>
                <div className="icon-btn" aria-hidden>🙂</div>
                <strong>{t.name}</strong>
              </div>
              <p style={{color:'var(--muted)'}}>{t.text}</p>
              <Rating value={t.rating} />
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section container card" style={{display:'grid', gridTemplateColumns:'1.2fr .8fr', padding:22, gap:16}}>
        <div>
          <h3>Join Our Newsletter</h3>
          <p style={{color:'var(--muted)'}}>Be the first to know about new arrivals and exclusive offers.</p>
          <div style={{display:'flex', gap:8, marginTop:10}}>
            <input className="input" placeholder="Enter your email" />
            <button className="btn">Subscribe</button>
          </div>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511" 
          alt="Decor vibe" 
          style={{borderRadius:12}}
        />
      </section>
    </div>
  );
}
