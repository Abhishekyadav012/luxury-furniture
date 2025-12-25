// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/products' },
    { name: 'Custom Furniture', path: '/custom' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full bg-ivory/95 backdrop-blur-sm z-50 border-b border-charcoal/10">
      <div className="container-custom px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-charcoal flex items-center justify-center">
              <span className="text-ivory font-playfair font-bold text-xl">A</span>
            </div>
            <span className="font-playfair text-2xl font-semibold tracking-tight">
              Artisan Luxe
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-sm font-medium tracking-wide uppercase transition-colors duration-300
                  ${location.pathname === link.path ? 'text-gold' : 'text-charcoal hover:text-gold'}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 -bottom-1 w-full h-px bg-gold"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="p-2 hover:text-gold transition-colors">
              <FiSearch size={20} />
            </button>
            <button className="p-2 hover:text-gold transition-colors">
              <FiUser size={20} />
            </button>
            <button className="p-2 hover:text-gold transition-colors relative">
              <FiHeart size={20} />
              <span className="absolute -top-1 -right-1 bg-gold text-charcoal text-xs w-4 h-4 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <button className="p-2 hover:text-gold transition-colors relative">
              <FiShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-gold text-charcoal text-xs w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-charcoal/10"
          >
            <div className="py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block py-2 text-lg font-medium uppercase
                    ${location.pathname === link.path ? 'text-gold' : 'text-charcoal hover:text-gold'}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center space-x-4 pt-4">
                <button className="p-2">
                  <FiSearch size={20} />
                </button>
                <button className="p-2">
                  <FiUser size={20} />
                </button>
                <button className="p-2 relative">
                  <FiHeart size={20} />
                  <span className="absolute -top-1 -right-1 bg-gold text-charcoal text-xs w-4 h-4 rounded-full flex items-center justify-center">
                    2
                  </span>
                </button>
                <button className="p-2 relative">
                  <FiShoppingBag size={20} />
                  <span className="absolute -top-1 -right-1 bg-gold text-charcoal text-xs w-4 h-4 rounded-full flex items-center justify-center">
                    3
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;