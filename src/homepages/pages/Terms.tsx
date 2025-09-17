import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <div className="container-custom max-w-4xl py-16">
          <h1 className="text-4xl font-bold text-navy mb-8">Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: December 2024</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-navy mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-4">
                By accessing and using Chatriox, you accept and agree to be bound by the terms 
                and provision of this agreement.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-navy mb-4">2. Service Description</h2>
              <p className="text-gray-700 mb-4">
                Chatriox provides email marketing, WhatsApp marketing, lead generation, 
                and related marketing automation services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-navy mb-4">3. User Responsibilities</h2>
              <p className="text-gray-700 mb-4">
                You are responsible for maintaining the confidentiality of your account 
                and password and for restricting access to your computer.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-navy mb-4">4. Prohibited Uses</h2>
              <p className="text-gray-700 mb-4">
                You may not use our service for any illegal or unauthorized purpose. 
                You must not transmit any worms or viruses or any code of a destructive nature.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-navy mb-4">5. Contact Information</h2>
              <p className="text-gray-700">
                Questions about the Terms of Service should be sent to us at 
                legal@chatriox.com or +1 (555) 123-4567.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
