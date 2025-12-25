// src/components/WhyChooseUs.js
import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiPackage, FiCheckSquare, FiClock } from 'react-icons/fi';

const features = [
  {
    icon: <FiAward size={40} />,
    title: 'Handcrafted Excellence',
    description: 'Each piece is meticulously crafted by master artisans'
  },
  {
    icon: <FiPackage size={40} />,
    title: 'Premium Materials',
    description: 'Only the finest sustainable woods and materials'
  },
  {
    icon: <FiCheckSquare size={40} />, // Changed from GiTreeRoot to FiCheckSquare
    title: 'Sustainable Wood',
    description: 'Ethically sourced from responsibly managed forests'
  },
  {
    icon: <FiClock size={40} />,
    title: '10+ Years Craftsmanship',
    description: 'Decades of expertise in luxury furniture making'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-charcoal text-ivory">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl mb-4">
            Why Choose Artisan Luxe
          </h2>
          <p className="text-ivory/70 text-lg max-w-2xl mx-auto">
            Experience the difference of true craftsmanship and unparalleled quality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center p-8 border border-ivory/10 hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="mb-6 text-gold group-hover:scale-110 transition-transform duration-300 inline-block">
                {feature.icon}
              </div>
              <h3 className="font-playfair text-2xl mb-4">
                {feature.title}
              </h3>
              <p className="text-ivory/70">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;