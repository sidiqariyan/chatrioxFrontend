import React, { useState } from 'react';
import { MapPin, ExternalLink, ChevronRight } from 'lucide-react';

const InteractiveMap = () => {
  const [selectedCase, setSelectedCase] = useState<number | null>(null);
  const [hoveredPin, setHoveredPin] = useState<number | null>(null);

  // Sample case studies with geographic locations
  const caseStudies = [
    {
      id: 1,
      company: "TechFlow Solutions",
      location: "San Francisco, USA",
      coordinates: { x: "15%", y: "35%" },
      industry: "SaaS",
      logo: "/api/placeholder/80/40",
      snippet: "Increased email open rates by 65% and generated $2M additional revenue",
      fullDescription: "TechFlow Solutions used Chatriox to completely transform their email marketing strategy, resulting in massive growth.",
      metrics: {
        openRate: "+65%",
        revenue: "$2M+",
        conversion: "+45%"
      },
      challenge: "Low email engagement and poor deliverability",
      solution: "AI-powered email optimization and smart sending",
      result: "300% improvement in campaign performance"
    },
    {
      id: 2,
      company: "RetailBoost",
      location: "London, UK",
      coordinates: { x: "50%", y: "25%" },
      industry: "E-commerce",
      logo: "/api/placeholder/80/40",
      snippet: "Achieved 95% WhatsApp open rates with 3x better customer engagement",
      fullDescription: "RetailBoost leveraged WhatsApp marketing to reach customers directly and drive sales.",
      metrics: {
        openRate: "95%",
        engagement: "+300%",
        sales: "+180%"
      },
      challenge: "Reaching customers on mobile platforms",
      solution: "WhatsApp bulk sender with personalization",
      result: "Became top customer communication channel"
    },
    {
      id: 3,
      company: "CloudVenture",
      location: "Toronto, Canada",
      coordinates: { x: "25%", y: "25%" },
      industry: "Cloud Services",
      logo: "/api/placeholder/80/40",
      snippet: "Found 10,000+ qualified prospects with 85% lead quality score",
      fullDescription: "CloudVenture used our lead scraper to build a massive pipeline of qualified prospects.",
      metrics: {
        leads: "10K+",
        quality: "85%",
        pipeline: "+500%"
      },
      challenge: "Finding qualified B2B prospects at scale",
      solution: "AI-powered lead scraping and verification",
      result: "Built largest qualified pipeline in company history"
    },
    {
      id: 4,
      company: "InnovateCorp",
      location: "Sydney, Australia",
      coordinates: { x: "85%", y: "70%" },
      industry: "Technology",
      logo: "/api/placeholder/80/40",
      snippet: "AI templates saved 20+ hours weekly with doubled conversion rates",
      fullDescription: "InnovateCorp automated their content creation with AI templates and saw immediate results.",
      metrics: {
        timeSaved: "20h/week",
        conversion: "+100%",
        efficiency: "+250%"
      },
      challenge: "Time-consuming content creation process",
      solution: "AI-powered template generation and optimization",
      result: "Fully automated content workflow"
    },
    {
      id: 5,
      company: "GrowthHackers",
      location: "Berlin, Germany",
      coordinates: { x: "52%", y: "30%" },
      industry: "Marketing",
      logo: "/api/placeholder/80/40",
      snippet: "Improved deliverability from 67% to 99.2% with immediate ROI",
      fullDescription: "GrowthHackers cleaned their email lists and achieved industry-leading deliverability.",
      metrics: {
        deliverability: "99.2%",
        improvement: "+48%",
        roi: "immediate"
      },
      challenge: "Poor email deliverability affecting campaigns",
      solution: "Advanced email verification and list cleaning",
      result: "Industry-leading deliverability rates"
    },
    {
      id: 6,
      company: "DataDriven",
      location: "Singapore",
      coordinates: { x: "75%", y: "55%" },
      industry: "Analytics",
      logo: "/api/placeholder/80/40",
      snippet: "Predict campaign success with 90% accuracy using deep insights",
      fullDescription: "DataDriven leveraged our analytics platform to become data-driven in their marketing.",
      metrics: {
        accuracy: "90%",
        insights: "+400%",
        optimization: "+75%"
      },
      challenge: "Lack of actionable marketing insights",
      solution: "Deep analytics and predictive modeling",
      result: "Became fully data-driven marketing organization"
    }
  ];

  const handlePinClick = (caseId: number) => {
    setSelectedCase(selectedCase === caseId ? null : caseId);
  };

  const selectedCaseData = caseStudies.find(c => c.id === selectedCase);

  return (
    <section className="section-padding bg-navy text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 border border-white/20 rounded-full"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Serving Clients <span className="gradient-text">Worldwide</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            Discover how businesses across the globe are achieving remarkable results with Chatriox. 
            Click on the pins to explore their success stories.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Interactive World Map */}
          <div className="lg:col-span-2">
            <div className="relative bg-white/5 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
              {/* World Map SVG */}
              <div className="relative w-full h-96 lg:h-[500px]">
                {/* Simplified world map background */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric/20 to-mint/20 rounded-2xl opacity-30"></div>
                
                {/* Continents representation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* North America */}
                    <div className="absolute top-8 left-4 w-32 h-40 bg-white/10 rounded-lg transform -rotate-12"></div>
                    {/* Europe */}
                    <div className="absolute top-6 left-1/2 w-16 h-24 bg-white/10 rounded transform -translate-x-1/2"></div>
                    {/* Asia */}
                    <div className="absolute top-4 right-8 w-40 h-32 bg-white/10 rounded-lg transform rotate-6"></div>
                    {/* Australia */}
                    <div className="absolute bottom-8 right-16 w-20 h-16 bg-white/10 rounded"></div>
                  </div>
                </div>

                {/* Interactive Pins */}
                {caseStudies.map((caseStudy) => (
                  <button
                    key={caseStudy.id}
                    className="absolute group z-10"
                    style={{ 
                      left: caseStudy.coordinates.x, 
                      top: caseStudy.coordinates.y,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => handlePinClick(caseStudy.id)}
                    onMouseEnter={() => setHoveredPin(caseStudy.id)}
                    onMouseLeave={() => setHoveredPin(null)}
                  >
                    {/* Pin */}
                    <div className={`relative transition-all duration-300 ${
                      selectedCase === caseStudy.id || hoveredPin === caseStudy.id 
                        ? 'scale-125' : 'scale-100'
                    }`}>
                      <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg transition-all duration-300 ${
                        selectedCase === caseStudy.id 
                          ? 'bg-mint' 
                          : 'bg-electric hover:bg-electric/80'
                      }`}>
                        <MapPin className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                      </div>
                      
                      {/* Hover Tooltip */}
                      {hoveredPin === caseStudy.id && (
                        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white text-navy p-3 rounded-lg shadow-xl whitespace-nowrap z-20">
                          <div className="font-semibold">{caseStudy.company}</div>
                          <div className="text-sm text-gray-600">{caseStudy.location}</div>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                        </div>
                      )}
                    </div>

                    {/* Animated Ripple Effect */}
                    <div className={`absolute inset-0 rounded-full border-2 border-electric animate-ping ${
                      selectedCase === caseStudy.id ? 'opacity-75' : 'opacity-0'
                    }`}></div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Case Study Details */}
          <div className="space-y-6">
            {selectedCaseData ? (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                {/* Company Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={selectedCaseData.logo}
                    alt={`${selectedCaseData.company} logo`}
                    className="h-10 w-20 object-contain bg-white/20 rounded p-2"
                  />
                  <div>
                    <h3 className="text-xl font-bold">{selectedCaseData.company}</h3>
                    <p className="text-gray-300 text-sm">{selectedCaseData.location} • {selectedCaseData.industry}</p>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {Object.entries(selectedCaseData.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-mint">{value}</div>
                      <div className="text-xs text-gray-400 capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-6">{selectedCaseData.snippet}</p>

                {/* Challenge, Solution, Result */}
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-400 uppercase tracking-wide mb-1">Challenge</h4>
                    <p className="text-sm">{selectedCaseData.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-400 uppercase tracking-wide mb-1">Solution</h4>
                    <p className="text-sm">{selectedCaseData.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-400 uppercase tracking-wide mb-1">Result</h4>
                    <p className="text-sm text-mint">{selectedCaseData.result}</p>
                  </div>
                </div>

                {/* CTA */}
                <button className="inline-flex items-center text-electric hover:text-electric/80 font-semibold group w-full justify-center py-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300">
                  Read Full Case Study
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center">
                <MapPin className="w-12 h-12 text-electric mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">Explore Success Stories</h3>
                <p className="text-gray-300 mb-6">
                  Click on any pin on the map to discover how businesses in that region 
                  are achieving remarkable results with Chatriox.
                </p>
                <div className="text-sm text-gray-400">
                  {caseStudies.length} case studies available
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-gradient-to-r from-electric/20 to-mint/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <h4 className="font-bold mb-4">Global Reach</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-300">Active Countries</span>
                  <span className="font-semibold">150+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Success Stories</span>
                  <span className="font-semibold">1,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Campaigns Delivered</span>
                  <span className="font-semibold">50M+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Customer Satisfaction</span>
                  <span className="font-semibold text-mint">99.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Join Our Global Success Stories?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Businesses worldwide trust Chatriox to transform their marketing. 
            Start your journey today and become our next success story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#get-started" className="btn-primary">
              Start Your Success Story
            </a>
            <a href="#demo" className="btn-outline text-white border-white hover:bg-white hover:text-navy">
              View All Case Studies
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;
