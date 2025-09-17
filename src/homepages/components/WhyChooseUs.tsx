import React from 'react';
import { 
  Target, 
  Brain, 
  Zap, 
  TrendingUp, 
  CheckCircle,
  ArrowRight 
} from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Reach & Engage",
      subtitle: "Connect with Your Audience Everywhere",
      description: "Multi-channel outreach across email and WhatsApp with intelligent targeting and personalization.",
      bullets: [
        "99.2% email deliverability with smart sending",
        "WhatsApp Business API integration",
        "Advanced audience segmentation",
        "Real-time engagement tracking"
      ],
      image: "/api/placeholder/500/400",
      icon: Target,
      stats: { value: "2.5x", label: "Higher Engagement" },
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Smart Lead Generation",
      subtitle: "AI-Powered Prospect Discovery",
      description: "Find and qualify high-value prospects with our intelligent lead scraping and verification system.",
      bullets: [
        "AI-powered lead discovery from any source",
        "Real-time email verification & validation",
        "Contact enrichment with social profiles",
        "GDPR & compliance-ready data collection"
      ],
      image: "/api/placeholder/500/400",
      icon: Brain,
      stats: { value: "85%", label: "Lead Quality Score" },
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "AI Campaign Optimizer",
      subtitle: "Intelligent Campaign Management",
      description: "Let AI optimize your campaigns for maximum performance with smart scheduling and content generation.",
      bullets: [
        "AI-generated email templates & content",
        "Smart send-time optimization",
        "A/B testing with automatic winners",
        "Predictive analytics for campaign success"
      ],
      image: "/api/placeholder/500/400",
      icon: Zap,
      stats: { value: "40%", label: "Better Open Rates" },
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Live Results",
      subtitle: "Real-Time Analytics & Insights",
      description: "Track every metric that matters with comprehensive analytics and actionable insights.",
      bullets: [
        "Real-time campaign performance tracking",
        "Advanced conversion attribution",
        "ROI calculation & revenue tracking",
        "Custom dashboards & automated reports"
      ],
      image: "/api/placeholder/500/400",
      icon: TrendingUp,
      stats: { value: "10x", label: "Faster Reporting" },
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
{/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Why Founders and CEOs Choose <span className="gradient-text">Chatriox</span>?
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            You run the business. We run your outreach. 
            Chatriox takes the repetitive, time-consuming work off your plate, 
            so you can focus on strategy, growth, and closing deals.
          </p>
        </div>

        {/* Benefit Highlights */}
        <div className="mb-20">
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-8 w-full max-w-full mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-md mb-2">Work Less, Achieve More</h4>
                  <p className="text-gray-600 text-sm">Automate bulk emails and WhatsApp campaigns.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-md mb-2">Unlimited Verified Leads</h4>
                  <p className="text-gray-600 text-sm">Find targeted contacts in seconds.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-md mb-2">Personalization at Scale</h4>
                  <p className="text-gray-600 text-sm">Send messages that feel one-on-one to thousands.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-md mb-2">Consistent Follow-Ups</h4>
                  <p className="text-sm text-gray-600">Never miss a chance to connect.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Feature Highlights */}
        <div className="space-y-24">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isReversed = index % 2 === 1;
            
            return (
              <div 
                key={feature.title}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isReversed ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Content */}
                <div className={`space-y-8 ${isReversed ? 'lg:col-start-2' : ''}`}>
                  {/* Icon & Stats */}
                  <div className="flex items-start justify-between">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Animated Stat */}
                    <div className="text-right">
                      <div className="text-3xl font-bold text-navy">
                        {feature.stats.value}
                      </div>
                      <div className="text-sm text-gray-500">
                        {feature.stats.label}
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-3xl lg:text-4xl font-bold text-navy mb-2">
                        {feature.title}
                      </h3>
                      <h4 className="text-xl text-electric font-semibold mb-4">
                        {feature.subtitle}
                      </h4>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-3">
                      {feature.bullets.map((bullet, bulletIndex) => (
                        <div key={bulletIndex} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-mint mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{bullet}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <button className="inline-flex items-center text-electric hover:text-electric/80 font-semibold group">
                      Learn more about {feature.title.toLowerCase()}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

                {/* Image/Visual */}
                <div className={`relative ${isReversed ? 'lg:col-start-1' : ''}`}>
                  <div className="relative group">
                    {/* Main Image Container */}
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                      <img
                        src={feature.image}
                        alt={`${feature.title} screenshot`}
                        className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      
                      {/* Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                      
                      {/* Content Overlay */}
                      <div className="absolute inset-0 p-6 flex flex-col justify-end">
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm font-medium text-gray-600">Live Demo</div>
                              <div className="text-lg font-bold text-navy">{feature.title}</div>
                            </div>
                            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-xl shadow-lg flex items-center justify-center animate-float">
                      <div className="text-center">
                        <div className="text-lg font-bold text-navy">{feature.stats.value}</div>
                        <div className="text-xs text-gray-500">{feature.stats.label}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-24 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-navy mb-4">
              Ready to Transform Your Outreach Strategy?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses who've already upgraded their marketing with Chatriox. 
              See the difference intelligent automation can make.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#get-started" className="btn-primary text-lg px-8 py-4">
                Start Your Free Trial
              </a>
              <a href="#demo" className="btn-secondary text-lg px-8 py-4">
                Watch Live Demo
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              No credit card required • 14-day free trial • Setup in under 2 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
