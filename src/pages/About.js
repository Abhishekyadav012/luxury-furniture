// src/pages/About.js
import React from 'react';

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="h-96 bg-charcoal text-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-playfair text-5xl md:text-6xl mb-6">Our Story</h1>
          <p className="text-ivory/70 text-xl">Where craftsmanship meets timeless elegance</p>
        </div>
      </div>

      <div className="container-custom section-padding">
        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="font-playfair text-4xl mb-8 text-center">Crafting Legacy Since 2010</h2>
          <div className="prose prose-lg mx-auto">
            <p className="text-lg mb-6">
              Founded with a vision to redefine luxury living, Artisan Luxe began as a small workshop 
              dedicated to preserving traditional furniture-making techniques while embracing 
              contemporary design.
            </p>
            <p className="text-lg mb-6">
              Today, we stand as a testament to the belief that true luxury lies in the details—the 
              hand-stitched seams, the carefully selected grains, the hours of meticulous craftsmanship 
              that transform raw materials into heirloom pieces.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="text-center">
              <div className="w-48 h-48 bg-charcoal/10 mx-auto mb-6"></div>
              <h3 className="font-playfair text-xl mb-2">Team Member</h3>
              <p className="text-charcoal/70">Master Artisan</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;