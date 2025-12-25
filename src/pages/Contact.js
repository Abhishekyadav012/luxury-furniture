// src/pages/Contact.js
import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Message sent! We\'ll respond within 24 hours.');
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="h-64 bg-charcoal text-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-playfair text-5xl mb-4">Contact Us</h1>
          <p className="text-ivory/70">Let's create something extraordinary together</p>
        </div>
      </div>

      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="font-playfair text-4xl mb-8">Get in Touch</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4">
                <FiMapPin className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Visit Our Showroom</h3>
                  <p className="text-charcoal/70">
                    123 Design District<br />
                    Delhi, 110017
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <FiPhone className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                  <p className="text-charcoal/70">
                    +91 6201644842<br />
                    <span className="text-sm">Mon-Fri: 9AM-6PM EST</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <FiMail className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <p className="text-charcoal/70">
                    abhi54243@gmail.com<br />
                    inquiries@artisanluxe.com
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <FiClock className="text-gold mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Hours</h3>
                  <p className="text-charcoal/70">
                    Monday - Friday: 9AM - 6PM<br />
                    Saturday: 10AM - 4PM<br />
                    Sunday: Appointment Only
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-charcoal/10 flex items-center justify-center">
              <p className="text-charcoal/50">Map Integration Here</p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-playfair text-4xl mb-8">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-medium">Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-charcoal/20 bg-transparent 
                             focus:outline-none focus:border-gold"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-charcoal/20 bg-transparent 
                             focus:outline-none focus:border-gold"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-medium">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-charcoal/20 bg-transparent 
                             focus:outline-none focus:border-gold"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Subject *</label>
                  <select
                    required
                    className="w-full px-4 py-3 border border-charcoal/20 bg-transparent 
                             focus:outline-none focus:border-gold"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option value="">Select a subject</option>
                    <option value="consultation">Design Consultation</option>
                    <option value="custom">Custom Furniture Inquiry</option>
                    <option value="support">Customer Support</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium">Message *</label>
                <textarea
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-charcoal/20 bg-transparent 
                           focus:outline-none focus:border-gold resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-4 text-lg"
              >
                Send Message
              </button>

              <p className="text-sm text-charcoal/50 text-center">
                We typically respond within 24 hours on business days
              </p>
            </form>

            {/* WhatsApp CTA */}
            <div className="mt-12 p-6 bg-gold/10 border border-gold/30">
              <h3 className="font-playfair text-xl mb-3">Quick Response via WhatsApp</h3>
              <p className="mb-4">For immediate assistance, message us directly:</p>
              <a
                href="https://wa.me/12125551234"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center"
              >
                <span>Chat on WhatsApp</span>
                <span className="ml-2">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;