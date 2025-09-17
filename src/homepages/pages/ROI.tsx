import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ROI = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <div className="container-custom text-center py-32">
          <h1 className="text-4xl font-bold text-navy mb-6">ROI Calculator</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Calculate your potential return on investment with Chatriox. 
            See projected savings and revenue growth.
          </p>
          <div className="bg-electric/10 rounded-2xl p-8 max-w-md mx-auto">
            <p className="text-electric font-semibold">Coming Soon</p>
            <p className="text-gray-600 mt-2">This page is under construction</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ROI;
