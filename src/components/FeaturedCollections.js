// src/components/FeaturedCollections.js
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const collections = [
  {
    id: 1,
    name: 'Living Room',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Elegant seating and storage solutions'
  },
  {
    id: 2,
    name: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Serene sleep sanctuaries'
  },
  {
    id: 3,
    name: 'Dining',
    image: 'https://images.unsplash.com/photo-1617806118233-18e5de26516a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Gather around exceptional tables'
  },
  {
    id: 4,
    name: 'Office',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Productive luxury workspaces'
  }
];

const FeaturedCollections = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl text-center mb-16">
            Our Collections
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden"
            >
              <div className="relative h-96 overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${collection.image})` }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="absolute inset-0 flex items-end p-8">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-playfair text-3xl text-ivory mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-ivory/80 mb-4">
                    {collection.description}
                  </p>
                  <Link 
                    to={`/products?category=${collection.name.toLowerCase().replace(' ', '-')}`}
                    className="inline-flex items-center text-gold hover:text-ivory transition-colors font-medium"
                  >
                    View Collection
                    <span className="ml-2 group-hover:ml-4 transition-all">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;