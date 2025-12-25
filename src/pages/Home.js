// src/pages/Home.js
import React from 'react';
import Hero from '../components/Hero';
import FeaturedCollections from '../components/FeaturedCollections';
import WhyChooseUs from '../components/WhyChooseUs';
import BestSellers from '../components/BestSellers';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div className="pt-20">
      <Hero />
      <FeaturedCollections />
      <WhyChooseUs />
      <BestSellers />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;