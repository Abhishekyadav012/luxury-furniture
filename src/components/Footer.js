// src/components/Footer.js - Make sure it has export default at the end
import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-custom px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-ivory flex items-center justify-center">
                <span className="text-charcoal font-playfair font-bold text-xl">A</span>
              </div>
              <span className="font-playfair text-2xl font-semibold">Artisan Luxe</span>
            </div>
            <p className="text-ivory/70 mb-6">
              Crafting luxury furniture for timeless living spaces since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-xl mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/products" className="text-ivory/70 hover:text-gold transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/custom" className="text-ivory/70 hover:text-gold transition-colors">
                  Custom Furniture
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ivory/70 hover:text-gold transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ivory/70 hover:text-gold transition-colors">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-playfair text-xl mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                  Interior Design
                </a>
              </li>
              <li>
                <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                  Custom Design
                </a>
              </li>
              <li>
                <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                  Delivery & Installation
                </a>
              </li>
              <li>
                <a href="#" className="text-ivory/70 hover:text-gold transition-colors">
                  Care & Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-xl mb-6">Contact Us</h3>
            <ul className="space-y-3">
              <li className="text-ivory/70">
                123 Design District<br />
                Delhi, 110017
              </li>
              <li className="text-ivory/70">
                Monday - Friday: 9AM - 6PM<br />
                Saturday: 10AM - 4PM
              </li>
              <li className="pt-4">
                <a href="tel:+12125551234" className="text-gold hover:text-ivory transition-colors">
                  +91 6201644842
                </a>
              </li>
              <li>
                <a href="mailto:info@artisanluxe.com" className="text-gold hover:text-ivory transition-colors">
                  info@artisanluxe.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-ivory/10 my-12"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-ivory/50 text-sm">
            © {currentYear} Artisan Luxe. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-ivory/50 hover:text-gold text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-ivory/50 hover:text-gold text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-ivory/50 hover:text-gold text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Make sure this export default exists
export default Footer;