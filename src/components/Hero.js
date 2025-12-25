// src/components/Hero.js
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1618220179428-22790b461013?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80")'
          }}
        />
      </div>

      {/* Content */}
      <div className="container-custom relative z-20 text-center text-ivory px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-light mb-6 tracking-tight">
            Crafted Luxury for<br />Timeless Living
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 max-w-2xl mx-auto tracking-wide">
            Premium handcrafted furniture that tells your story
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/products" className="btn-gold inline-block text-center">
              Explore Collection
            </Link>
            <Link to="/custom" className="btn-secondary border-ivory text-ivory hover:bg-ivory hover:text-charcoal inline-block text-center">
              Book Consultation
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-px h-12 bg-ivory/60"></div>
      </motion.div>
    </section>
  );
};

export default Hero;