import React from 'react';

const TrustLogos = () => {
  // Sample company logos - in production these would come from CMS
  const companies = [
    { name: 'Microsoft', logo: '/api/placeholder/120/60' },
    { name: 'Google', logo: '/api/placeholder/120/60' },
    { name: 'Amazon', logo: '/api/placeholder/120/60' },
    { name: 'Salesforce', logo: '/api/placeholder/120/60' },
    { name: 'HubSpot', logo: '/api/placeholder/120/60' },
    { name: 'Shopify', logo: '/api/placeholder/120/60' },
    { name: 'Stripe', logo: '/api/placeholder/120/60' },
    { name: 'Slack', logo: '/api/placeholder/120/60' },
    { name: 'Zoom', logo: '/api/placeholder/120/60' },
    { name: 'Adobe', logo: '/api/placeholder/120/60' },
    { name: 'Oracle', logo: '/api/placeholder/120/60' },
    { name: 'IBM', logo: '/api/placeholder/120/60' },
  ];

  // Duplicate the array for seamless infinite scroll
  const duplicatedCompanies = [...companies, ...companies];

  return (
    <section className="py-16 bg-gray-50/50 border-y border-gray-100">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Trusted by Leading Companies Worldwide
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-electric to-mint mx-auto"></div>
        </div>

        {/* Logos Marquee */}
        <div className="relative overflow-hidden">
          {/* Gradient Fade Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50/50 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50/50 to-transparent z-10"></div>
          
          {/* Scrolling Container */}
          <div className="flex space-x-16 animate-scroll">
            {duplicatedCompanies.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex-shrink-0 group cursor-pointer"
              >
                <div className="relative w-32 h-16 flex items-center justify-center">
                  {/* Logo Placeholder */}
                  <div className="w-24 h-12 bg-gray-200 rounded-lg flex items-center justify-center opacity-60 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105">
                    <span className="text-xs font-semibold text-gray-600 text-center px-2">
                      {company.name}
                    </span>
                  </div>
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-electric/5 to-mint/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-navy">100K+</div>
            <div className="text-sm text-gray-600">Active Users</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-navy">50K+</div>
            <div className="text-sm text-gray-600">Campaigns/Month</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-navy">99.2%</div>
            <div className="text-sm text-gray-600">Deliverability Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-navy">150+</div>
            <div className="text-sm text-gray-600">Countries Served</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TrustLogos;
