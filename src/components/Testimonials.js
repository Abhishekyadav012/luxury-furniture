// src/components/Testimonials.js
import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Eleanor Richardson',
    role: 'Interior Designer',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    quote: 'The craftsmanship is unparalleled. Each piece tells a story of dedication and excellence.',
    rating: 5
  },
  {
    name: 'Marcus Chen',
    role: 'Hotel Owner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    quote: 'Our guests consistently compliment the furniture. It elevates the entire experience.',
    rating: 5
  },
  {
    name: 'Isabella Rossi',
    role: 'Art Collector',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    quote: 'These are not just furniture pieces - they are functional art.',
    rating: 5
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section className="section-padding bg-ivory">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl mb-4">
            Client Stories
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Hear what our esteemed clients say about their Artisan Luxe experience
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                animate={{ 
                  opacity: index === activeIndex ? 1 : 0,
                  x: index === activeIndex ? 0 : 100 
                }}
                transition={{ duration: 0.5 }}
                className={`absolute inset-0 ${index === activeIndex ? 'relative' : 'hidden'}`}
              >
                <div className="bg-charcoal text-ivory p-12 rounded-none">
                  <div className="flex items-start space-x-8">
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 rounded-full overflow-hidden">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <FiStar key={i} className="text-gold fill-gold" size={20} />
                        ))}
                      </div>
                      <blockquote className="text-2xl font-playfair font-light mb-8 italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div>
                        <p className="font-semibold text-lg">{testimonial.name}</p>
                        <p className="text-ivory/70">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300
                  ${index === activeIndex ? 'bg-gold w-8' : 'bg-charcoal/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;