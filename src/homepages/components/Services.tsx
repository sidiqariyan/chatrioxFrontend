import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  MessageCircle, 
  Search, 
  ShieldCheck, 
  Sparkles, 
  BarChart3,
  ArrowRight,
  Zap
} from 'lucide-react';

const Services = () => {
  const features = [
    {
      icon: Mail,
      title: "Bulk Email Sending",
      benefit: "Reach Thousands Instantly Launch targeted campaigns with high deliverability.",
      description: "Advanced email automation with smart scheduling, A/B testing, and real-time analytics.",
      gradient: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      link: "/email-sender"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Bulk Messaging",
      benefit: "Personalize at Scale Engage prospects on the platform they use most.",
      description: "Direct messaging with multimedia support, templates, and compliance tools.",
      gradient: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
      link: "/whatsapp-sender"
    },
    {
      icon: Search,
      title: "Lead Scraper",
      benefit: "Find and collect high-quality leads from any source",
      description: "AI-powered lead discovery with advanced filtering and data enrichment.",
      gradient: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      link: "/mail-scraper"
    },
    {
      icon: ShieldCheck,
      title: "Email Verifier",
      benefit: "Ensure clean lists with 99.9% email verification accuracy",
      description: "Real-time verification, bounce protection, and reputation management.",
      gradient: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      link: "/email-validation"
    },
    {
      icon: Sparkles,
      title: "AI Template Builder",
      benefit: "Create compelling campaigns with AI-powered templates",
      description: "Smart content generation, personalization, and optimization tools.",
      gradient: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600",
      link: "/"
    },
    {
      icon: BarChart3,
      title: "Deep Insights Analytical",
      benefit: "Track performance with advanced analytics and reporting",
      description: "Real-time dashboards, conversion tracking, and predictive analytics.",
      gradient: "from-teal-500 to-cyan-500",
      bgColor: "bg-teal-50",
      iconColor: "text-teal-600",
      link: "/email-tracking"
    }
  ];

  return (
    <section id="features" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-electric/10 text-electric rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Complete Marketing Suite
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Everything You Need to Scale Outreach — In One Platform
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Higher deliverability, better conversions — Send Bulk Emails & Bulk WhatsApp Messages, 
            clean your email lists, and track real-time results — all from one dashboard.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.link}
                className="group relative bg-white rounded-2xl border border-gray-100 hover:border-gray-200 p-8 card-hover transition-all duration-300 hover:shadow-xl block"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`relative w-16 h-16 ${feature.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-8 h-8 ${feature.iconColor}`} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-electric transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {feature.benefit}
                  </p>
                  
                  <p className="text-sm text-gray-500 mb-6">
                    {feature.description}
                  </p>

                  {/* Learn More Link */}
                  <span className="inline-flex items-center text-electric hover:text-electric/80 font-semibold group-hover:translate-x-1 transition-all duration-300">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-electric/20 transition-colors duration-300"></div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-electric/5 to-mint/5 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-navy mb-4">
              See Chatriox in Action
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
In under 2 minutes, see how easy it is to import leads, launch campaigns, and start conversations automatically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#demo" className="btn-primary">
                Watch Demo
              </a>
              <a href="#get-started" className="btn-secondary">
                Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;