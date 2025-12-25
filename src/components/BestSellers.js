// src/components/BestSellers.js
import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiHeart, FiEye } from 'react-icons/fi';

const products = [
  {
    id: 1,
    name: 'Avalon Sofa',
    price: '$4,850',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    category: 'Living Room'
  },
  {
    id: 2,
    name: 'Celestial Bed',
    price: '$6,200',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    category: 'Bedroom'
  },
  {
    id: 3,
    name: 'Marble Dining Table',
    price: '$8,500',
    image: 'https://images.unsplash.com/photo-1617806118233-18e5de26516a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    category: 'Dining'
  },
  {
    id: 4,
    name: 'Executive Desk',
    price: '$3,950',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    category: 'Office'
  },
  {
    id: 5,
    name: 'Vintage Armchair',
    price: '$2,800',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    category: 'Living Room'
  }
];

const BestSellers = () => {
  const scrollContainer = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scroll = (direction) => {
    const container = scrollContainer.current;
    const scrollAmount = 400;
    
    if (direction === 'left') {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
    
    updateButtonVisibility();
  };

  const updateButtonVisibility = () => {
    const container = scrollContainer.current;
    setShowLeft(container.scrollLeft > 0);
    setShowRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth
    );
  };

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="font-playfair text-4xl md:text-5xl mb-4">
              Best Sellers
            </h2>
            <p className="text-charcoal/70">
              Our most sought-after pieces
            </p>
          </div>
          <Link 
            to="/products" 
            className="text-gold hover:text-charcoal transition-colors font-medium hidden md:block"
          >
            View All Products →
          </Link>
        </motion.div>

        <div className="relative">
          {/* Navigation Buttons */}
          {showLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 
                       bg-ivory/80 backdrop-blur-sm p-3 rounded-full border border-charcoal/10
                       hover:bg-ivory transition-colors hidden md:block"
            >
              <FiChevronLeft size={24} />
            </button>
          )}
          
          {showRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 
                       bg-ivory/80 backdrop-blur-sm p-3 rounded-full border border-charcoal/10
                       hover:bg-ivory transition-colors hidden md:block"
            >
              <FiChevronRight size={24} />
            </button>
          )}

          {/* Scrollable Products */}
          <div 
            ref={scrollContainer}
            onScroll={updateButtonVisibility}
            className="flex overflow-x-auto space-x-8 pb-8 scrollbar-hide"
            style={{ scrollBehavior: 'smooth' }}
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="min-w-[300px] md:min-w-[350px] flex-shrink-0 group relative"
              >
                <div className="relative overflow-hidden mb-6">
                  <div 
                    className="h-96 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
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
                  
                  {/* Category Tag */}
                  <div className="absolute top-4 left-4 bg-ivory px-4 py-1 text-sm font-medium">
                    {product.category}
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="font-playfair text-2xl mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gold text-lg mb-4">
                    {product.price}
                  </p>
                  <Link 
                    to={`/products/${product.id}`}
                    className="btn-secondary inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link 
            to="/products" 
            className="text-gold hover:text-charcoal transition-colors font-medium"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;