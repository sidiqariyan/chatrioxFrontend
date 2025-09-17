import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CaseStudies = () => {
  const caseStudies = [
    {
      company: "TechFlow Solutions",
      industry: "SaaS",
      logo: "/api/placeholder/120/60",
      heroStat: "300% increase in trial conversions",
      challenge: "Low email deliverability was hurting their user acquisition funnel",
      solution: "Implemented Chatriox's AI-powered email optimization and verification system",
      results: ["Email deliverability improved from 67% to 99.2%", "Trial sign-ups increased by 300%", "Generated $2M in additional ARR"],
      quote: "Chatriox transformed our email marketing completely. The improvement in deliverability alone paid for itself in the first month.",
      author: "Sarah Chen, VP Marketing"
    },
    {
      company: "RetailBoost",
      industry: "E-commerce", 
      logo: "/api/placeholder/120/60",
      heroStat: "250% boost in customer engagement",
      challenge: "Needed a direct way to reach customers and reduce cart abandonment",
      solution: "Deployed WhatsApp marketing with personalized product recommendations",
      results: ["Cart abandonment reduced by 40%", "Customer engagement up 250%", "Average order value increased by 35%"],
      quote: "WhatsApp marketing through Chatriox gives us a direct line to our customers. The engagement rates are incredible.",
      author: "Marcus Rodriguez, Growth Manager"
    },
    {
      company: "CloudVenture Agency",
      industry: "Marketing Agency",
      logo: "/api/placeholder/120/60", 
      heroStat: "500% more qualified leads generated",
      challenge: "Manual lead generation was time-consuming and didn't scale",
      solution: "Used Chatriox's lead scraper and verification tools for automated prospecting",
      results: ["Generated 10,000+ verified leads", "Reduced lead generation time by 80%", "Increased client revenue by 150%"],
      quote: "The lead scraper found prospects we never would have discovered manually. Our clients are seeing amazing results.",
      author: "Emily Watson, CEO"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
          <div className="container-custom text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-navy mb-6">
              Real Results from <span className="gradient-text">Real Customers</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how businesses like yours are using Chatriox to transform their marketing 
              and achieve measurable success.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom space-y-20">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white rounded-3xl p-12 border border-gray-200 shadow-lg">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <img src={study.logo} alt={study.company} className="h-12" />
                      <div>
                        <h2 className="text-2xl font-bold text-navy">{study.company}</h2>
                        <p className="text-gray-600">{study.industry}</p>
                      </div>
                    </div>
                    
                    <div className="text-4xl font-bold text-electric mb-8">
                      {study.heroStat}
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-navy mb-2">Challenge</h3>
                        <p className="text-gray-700">{study.challenge}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-navy mb-2">Solution</h3>
                        <p className="text-gray-700">{study.solution}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-navy mb-2">Results</h3>
                        <ul className="space-y-2">
                          {study.results.map((result, i) => (
                            <li key={i} className="flex items-center text-gray-700">
                              <span className="w-2 h-2 bg-mint rounded-full mr-3"></span>
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-electric/5 to-mint/5 rounded-2xl p-8">
                    <blockquote className="text-lg text-gray-700 mb-6">
                      "{study.quote}"
                    </blockquote>
                    <cite className="font-semibold text-navy">
                      {study.author}
                    </cite>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-padding bg-navy text-white">
          <div className="container-custom text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Write Your Success Story?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join these successful companies and see what Chatriox can do for your business.
            </p>
            <button className="btn-primary bg-electric">Start Your Free Trial</button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudies;
