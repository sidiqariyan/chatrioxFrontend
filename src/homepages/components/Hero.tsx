import React, { useState } from 'react';
import { Play, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const [showVideoModal, setShowVideoModal] = useState(false);

  const dashboardImages = [
    '/api/placeholder/600/400', // Campaign Dashboard
    '/api/placeholder/600/400', // Analytics View
    '/api/placeholder/600/400', // Email Builder
    '/api/placeholder/600/400', // WhatsApp Interface
  ];

  const [currentImage, setCurrentImage] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % dashboardImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    "Save 20+ hours/week",
    "Reach thousands in minutes",
    "Never run out of verified leads"
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-mint/5"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-electric/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-mint/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-mint/10 text-mint-700 rounded-full text-sm font-medium animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2" />
              Trusted by 100,000+ Businesses Worldwide
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-navy leading-[1.1] text-balance animate-fade-in-up">
                Too Busy to Do Outreach? {' '}
                <span className="gradient-text">Let AI Handle It for You.</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
Automate bulk email sending, WhatsApp messaging, and lead scraping — so you can focus on running your business, not chasing leads.              </p>
            </div>

            {/* Feature Points */}
            <div className="flex flex-wrap gap-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {features.map((feature, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-mint mr-2 flex-shrink-0" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <a
                href="#get-started"
                className="btn-primary text-lg px-8 py-4 group"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <button
                onClick={() => setShowVideoModal(true)}
                className="btn-secondary text-lg px-8 py-4 group"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <p className="text-sm text-gray-500 mb-4">Trusted by leading companies worldwide</p>
              <div className="flex items-center space-x-8 opacity-60">
                {/* Placeholder for trust logos */}
                <div className="h-8 w-24 bg-gray-200 rounded"></div>
                <div className="h-8 w-24 bg-gray-200 rounded"></div>
                <div className="h-8 w-24 bg-gray-200 rounded"></div>
                <div className="h-8 w-24 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {/* Main Dashboard Mockup */}
            <div className="relative">
              {/* Browser Window Frame */}
              <div className="bg-white rounded-2xl shadow-2xl border overflow-hidden transform hover:scale-105 transition-transform duration-700">
                {/* Browser Header */}
                <div className="bg-gray-100 px-4 py-3 flex items-center space-x-2 border-b">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="bg-white rounded px-3 py-1 text-xs text-gray-600">
                      app.chatriox.com/dashboard
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="relative h-80 lg:h-96 overflow-hidden">
                  {dashboardImages.map((image, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentImage ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Dashboard view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {/* Content Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-electric/20 to-transparent">
                        <div className="p-6 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                              <span className="text-sm font-semibold text-navy">
                                {index === 0 && "Campaign Dashboard"}
                                {index === 1 && "Real-time Analytics"}
                                {index === 2 && "AI Email Builder"}
                                {index === 3 && "WhatsApp Campaigns"}
                              </span>
                            </div>
                            <div className="bg-mint/20 backdrop-blur-sm rounded-full px-3 py-1">
                              <span className="text-xs font-medium text-mint-700">Live</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 animate-float">
                <div className="text-center">
                  <div className="text-2xl font-bold text-electric">99.2%</div>
                  <div className="text-xs text-gray-600">Deliverability</div>
                </div>  
              </div>

              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-mint">50K+</div>
                  <div className="text-xs text-gray-600">Campaigns/Month</div>
                </div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {dashboardImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentImage ? 'bg-electric' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative bg-white rounded-2xl overflow-hidden max-w-4xl w-full mx-4">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors"
            >
              ×
            </button>
            <div className="aspect-video bg-gray-900 flex items-center justify-center">
              <div className="text-white text-center">
                <Play className="w-20 h-20 mx-auto mb-4 opacity-60" />
                <p className="text-lg opacity-80">Demo Video Placeholder</p>
                <p className="text-sm opacity-60 mt-2">Video integration would go here</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
