// src/pages/CustomFurniture.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CustomFurniture = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    material: '',
    dimensions: { width: '', height: '', depth: '' },
    finish: '',
    requirements: ''
  });

  const categories = ['Sofa', 'Bed', 'Dining Table', 'Armchair', 'Desk', 'Custom'];
  const materials = ['Walnut', 'Oak', 'Mahogany', 'Leather', 'Marble', 'Mixed'];
  const finishes = ['Natural', 'Matte', 'Gloss', 'Distressed', 'Stained'];

  const nextStep = () => setStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Custom quote request submitted! We\'ll contact you within 24 hours.');
  };

  return (
    <div className="pt-20">
      <div className="h-64 bg-charcoal text-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-playfair text-5xl mb-4">Custom Furniture</h1>
          <p className="text-ivory/70">Create your dream piece, tailored to perfection</p>
        </div>
      </div>

      <div className="container-custom section-padding">
        {/* Progress Bar */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="flex justify-between items-center relative">
            {[1, 2, 3, 4, 5].map((stepNum) => (
              <div key={stepNum} className="flex flex-col items-center relative z-10">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2
                  ${stepNum <= step ? 'bg-gold text-charcoal' : 'bg-charcoal/10 text-charcoal/50'}`}>
                  {stepNum}
                </div>
                <span className="text-sm">
                  {stepNum === 1 && 'Category'}
                  {stepNum === 2 && 'Material'}
                  {stepNum === 3 && 'Dimensions'}
                  {stepNum === 4 && 'Finish'}
                  {stepNum === 5 && 'Requirements'}
                </span>
              </div>
            ))}
            <div className="absolute top-6 left-12 right-12 h-0.5 bg-charcoal/10">
              <motion.div
                className="h-full bg-gold"
                initial={{ width: '0%' }}
                animate={{ width: `${(step - 1) * 25}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h2 className="font-playfair text-3xl mb-6">Choose Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, category });
                        nextStep();
                      }}
                      className="h-32 border-2 border-charcoal/20 hover:border-gold hover:bg-gold/5 
                               transition-all duration-300 flex items-center justify-center text-lg"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h2 className="font-playfair text-3xl mb-6">Select Material</h2>
                <div className="space-y-4">
                  {materials.map((material) => (
                    <button
                      key={material}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, material });
                        nextStep();
                      }}
                      className="w-full p-6 border border-charcoal/20 hover:border-gold 
                               hover:bg-gold/5 transition-all duration-300 text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{material}</span>
                        <span className="text-gold">→</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Add steps 3-5 similarly */}

            <div className="flex justify-between mt-12">
              {step > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-secondary"
                >
                  Back
                </button>
              )}
              
              {step < 5 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary ml-auto"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-gold ml-auto"
                >
                  Get Custom Quote
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomFurniture;