// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import Rating from './Rating';
// import Modal from './Modal';
// import { useCart } from './cartContext';

// export default function ProductCard({ product }){
//   const [open, setOpen] = useState(false);
//   const { addToCart } = useCart();

//   return (
//     <div className="card product-card">
//       <Link to={`/product/${product.id}`} className="img-wrap">
//         {/* <img src={product.images[0]} alt={product.title} loading="lazy"/> */}
//         <img src={product.image} alt={product.title} loading="lazy" />

//       </Link>
//       <div className="product-info">
//         <div className="badge">{product.category}</div>
//         <h3 style={{margin:'8px 0 4px'}}>{product.title}</h3>
//         <Rating value={product.rating} />
//         <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:10}}>
//           <div className="price">₹ {product.price.toLocaleString()}</div>
//           <button className="btn" onClick={()=>addToCart(product, 1)}>Add to Cart</button>
//         </div>
//       </div>
//       <div className="quick-view">
//         <button className="btn ghost" onClick={()=>setOpen(true)}>Quick View</button>
//       </div>
//       <Modal open={open} onClose={()=>setOpen(false)}>
//         <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
//           <img style={{borderRadius:12}} src={product.images[0]} alt={product.title} />
//           <div>
//             <h3>{product.title}</h3>
//             <Rating value={product.rating} />
//             <p style={{color:'var(--muted)'}}>{product.description}</p>
//             <div className="price" style={{margin:'12px 0'}}>₹ {product.price.toLocaleString()}</div>
//             <div className="btns" style={{display:'flex', gap:10}}>
//               <Link to={`/product/${product.id}`} className="btn">View Details</Link>
//               <button className="btn ghost" onClick={()=>{ addToCart(product,1); }}>Add to Cart</button>
//             </div>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   )
// }



import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Rating from './Rating';
import Modal from './Modal';
import { useCart } from './cartContext';

export default function ProductCard({ product }) {
  const [open, setOpen] = useState(false);
  const { addToCart } = useCart();

  return (
    <div className="card product-card">
      <Link to={`/product/${product.id}`} className="img-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-info">
        <div className="badge">{product.category}</div>
        <h3 style={{ margin: '8px 0 4px' }}>{product.title}</h3>
        <Rating value={product.rating} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 10,
          }}
        >
          <div className="price">₹ {product.price.toLocaleString()}</div>
          <button className="btn" onClick={() => addToCart(product, 1)}>
            Add to Cart
          </button>
        </div>
      </div>

      <div className="quick-view">
        <button className="btn ghost" onClick={() => setOpen(true)}>
          Quick View
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <img style={{ borderRadius: 12 }} src={product.image} alt={product.title} />
          <div>
            <h3>{product.title}</h3>
            <Rating value={product.rating} />
            <p style={{ color: 'var(--muted)' }}>{product.description}</p>
            <div className="price" style={{ margin: '12px 0' }}>
              ₹ {product.price.toLocaleString()}
            </div>
            <div className="btns" style={{ display: 'flex', gap: 10 }}>
              <Link to={`/product/${product.id}`} className="btn">
                View Details
              </Link>
              <button
                className="btn ghost"
                onClick={() => {
                  addToCart(product, 1);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
