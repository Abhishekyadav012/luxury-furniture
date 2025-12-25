// src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiEye } from 'react-icons/fi';

const ProductCard = ({ product, viewMode }) => {
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col md:flex-row gap-8 border border-charcoal/10 p-6 hover:shadow-xl transition-shadow">
        <div className="md:w-1/3">
          <div 
            className="h-64 md:h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${product.image})` }}
          />
        </div>
        <div className="md:w-2/3">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-playfair text-2xl mb-2">{product.name}</h3>
              <p className="text-gold text-xl">{product.price}</p>
            </div>
            <button className="p-2 hover:text-gold transition-colors">
              <FiHeart size={20} />
            </button>
          </div>
          <p className="text-charcoal/70 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
          </p>
          <div className="flex items-center space-x-4">
            <Link to={`/products/${product.id}`} className="btn-primary">
              View Details
            </Link>
            <button className="btn-secondary">
              Quick View
            </button>
          </div>
          <div className="mt-6 flex items-center space-x-4 text-sm text-charcoal/60">
            <span>Material: {product.material?.join(', ')}</span>
            <span>Color: {product.color?.join(', ')}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group">
      <div className="relative overflow-hidden mb-4">
        <div 
          className="h-80 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 
                      transition-opacity duration-300 flex items-center justify-center space-x-4">
          <button className="bg-ivory p-3 rounded-full hover:bg-gold transition-colors">
            <FiHeart size={20} />
          </button>
          <Link 
            to={`/products/${product.id}`}
            className="bg-ivory p-3 rounded-full hover:bg-gold transition-colors"
          >
            <FiEye size={20} />
          </Link>
        </div>
        
        {/* Wishlist Button */}
        <button className="absolute top-4 right-4 p-2 bg-ivory/80 backdrop-blur-sm 
                         rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <FiHeart size={20} />
        </button>
      </div>
      
      <div className="text-center">
        <h3 className="font-playfair text-xl mb-2">{product.name}</h3>
        <p className="text-gold text-lg mb-4">{product.price}</p>
        <Link 
          to={`/products/${product.id}`}
          className="btn-secondary inline-block"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;