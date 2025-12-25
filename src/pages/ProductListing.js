// src/pages/ProductListing.js
import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { motion } from 'framer-motion';

// Mock products data
const products = [
  {
    id: 1,
    name: 'Avalon Sofa',
    price: '$4,850',
    category: 'living-room',
    material: ['Leather', 'Walnut'],
    color: ['Charcoal', 'Ivory'],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  // Add more products...
];

const ProductListing = () => {
  const [filters, setFilters] = useState({
    category: '',
    priceRange: [0, 10000],
    materials: [],
    colors: []
  });
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = products.filter(product => {
    // Filter logic here
    return true;
  });

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <div className="h-64 bg-charcoal text-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-playfair text-5xl mb-4">Collections</h1>
          <p className="text-ivory/70">Discover our curated selection of luxury furniture</p>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <FilterSidebar filters={filters} setFilters={setFilters} />
            
            {/* Products Grid */}
            <div className="flex-grow">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <p className="text-charcoal/70">
                  Showing {filteredProducts.length} products
                </p>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'text-gold' : 'text-charcoal/50'}`}
                    >
                      Grid
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'text-gold' : 'text-charcoal/50'}`}
                    >
                      List
                    </button>
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent border border-charcoal/20 px-4 py-2 focus:outline-none focus:border-gold"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>
              </div>

              {/* Products */}
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
                : 'space-y-8'
              }>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProductCard 
                      product={product} 
                      viewMode={viewMode}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {filteredProducts.length > 0 && (
                <div className="flex justify-center mt-12">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:text-gold transition-colors">←</button>
                    {[1, 2, 3].map(num => (
                      <button
                        key={num}
                        className={`w-10 h-10 flex items-center justify-center
                          ${num === 1 ? 'bg-charcoal text-ivory' : 'hover:text-gold'}`}
                      >
                        {num}
                      </button>
                    ))}
                    <button className="p-2 hover:text-gold transition-colors">→</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;






