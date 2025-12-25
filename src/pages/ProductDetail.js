// src/pages/ProductDetail.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShare2, FiTruck, FiShield } from 'react-icons/fi';

const ProductDetail = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const images = [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540574163026-643ea20ade25?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ];

  const product = {
    name: 'Avalon Sofa',
    price: '$4,850',
    description: 'A masterpiece of contemporary design, the Avalon Sofa combines luxury comfort with impeccable craftsmanship.',
    materials: ['Italian Full-Grain Leather', 'Solid Walnut Wood', 'Premium Foam Cushioning'],
    dimensions: 'Width: 96" | Depth: 38" | Height: 32"',
    features: ['Hand-stitched Leather', 'Solid Wood Frame', 'Removable Cushion Covers', '10-Year Warranty']
  };

  return (
    <div className="pt-20">
      <div className="container-custom section-padding">
        {/* Breadcrumb */}
        <div className="mb-8 text-charcoal/60">
          <a href="/" className="hover:text-gold">Home</a> / 
          <a href="/products" className="hover:text-gold"> Collections</a> / 
          <span className="text-charcoal"> {product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div>
            <div className="h-[500px] mb-4 overflow-hidden">
              <motion.img
                key={selectedImage}
                src={images[selectedImage]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full object-cover cursor-zoom-in"
              />
            </div>
            <div className="flex space-x-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 flex-shrink-0 border-2 transition-all
                    ${selectedImage === index ? 'border-gold' : 'border-transparent'}`}
                >
                  <img
                    src={img}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="font-playfair text-4xl md:text-5xl mb-4">{product.name}</h1>
            <p className="text-gold text-3xl mb-8">{product.price}</p>
            
            <p className="text-lg text-charcoal/70 mb-8">{product.description}</p>
            
            <div className="space-y-4 mb-8">
              <div>
                <h3 className="font-semibold mb-2">Materials</h3>
                <ul className="list-disc list-inside text-charcoal/70">
                  {product.materials.map((material, idx) => (
                    <li key={idx}>{material}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Dimensions</h3>
                <p className="text-charcoal/70">{product.dimensions}</p>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border border-charcoal/20">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-charcoal/5"
                  >
                    -
                  </button>
                  <span className="px-4 py-3">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-charcoal/5"
                  >
                    +
                  </button>
                </div>
                <button className="btn-primary flex-grow">
                  Add to Cart
                </button>
                <button className="p-3 border border-charcoal/20 hover:border-gold">
                  <FiHeart size={20} />
                </button>
                <button className="p-3 border border-charcoal/20 hover:border-gold">
                  <FiShare2 size={20} />
                </button>
              </div>
              
              <button className="btn-gold w-full mb-4">
                Book Customization Consultation
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <FiTruck className="text-gold" size={24} />
                <div>
                  <p className="font-semibold">Free Shipping</p>
                  <p className="text-sm text-charcoal/60">8-12 weeks delivery</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FiShield className="text-gold" size={24} />
                <div>
                  <p className="font-semibold">10-Year Warranty</p>
                  <p className="text-sm text-charcoal/60">Craftsmanship guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="border-b border-charcoal/10">
            <div className="flex space-x-8">
              {['description', 'features', 'care', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-1 text-lg font-medium uppercase tracking-wide relative
                    ${activeTab === tab ? 'text-charcoal' : 'text-charcoal/50 hover:text-charcoal'}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="py-12">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-lg mb-6">
                  The Avalon Sofa represents the pinnacle of luxury furniture design. Each piece is handcrafted by our master artisans using techniques passed down through generations.
                </p>
                <p className="text-lg mb-6">
                  The frame is constructed from sustainably sourced solid walnut, joined using traditional mortise and tenon techniques for unparalleled durability. The Italian full-grain leather is hand-selected and vegetable-tanned for a rich patina that improves with age.
                </p>
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-gold mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {activeTab === 'care' && (
              <div className="space-y-6">
                <h3 className="text-2xl font-playfair">Care Instructions</h3>
                <p>Gently dust with a soft, dry cloth. For leather, use a specialized leather conditioner every 6 months. Avoid direct sunlight and extreme humidity.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;