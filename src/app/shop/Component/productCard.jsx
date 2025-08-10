import React from 'react';
import './ProductCard.css';
import Link from 'next/link';

export default function ProductCard({ products }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product._id} className="product-card">
          <div className="product-image-container">
            <img 
              src={product.image[0]} 
              alt={product.name} 
              className="product-image"
              loading="lazy"
            />
          </div>
          <div className="product-details">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-description">
              {product.description.split(' ').slice(0, 10).join(' ')}...
            </p>
            <div className="product-rating" suppressHydrationWarning>
              {typeof window === 'undefined' ? null : (
                <>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span 
                      key={i} 
                      className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="rating-value">{product.rating.toFixed(1)} ★</span>
                </>
              )}
            </div>
            <div className="product-pricing">
              <span className="current-price">${product.offerPrice.toFixed(2)}</span>
            </div>
            <Link href={`/shop/${product._id}`}><button className="buy-now-button">Buy now</button></Link>
          </div>
        </div>
      ))}
    </div>
  );
}