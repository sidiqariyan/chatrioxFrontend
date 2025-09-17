import React, { useState } from 'react';
import { 
  Mail, 
  MessageCircle, 
  Search, 
  ShieldCheck, 
  Sparkles, 
  BarChart3, 
  ArrowRight, 
  Play,
  CheckCircle,
  TrendingUp,
  Zap,
  Globe
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const mainFeatures = [
    {
      id: 'bulk-email',
      icon: Mail,
      title: "Bulk Email Sender",
      subtitle: "Send Tons of Emails with 99%+ Inbox Placement",
      description: "Our advanced bulk email sender is built to ensure your campaigns never land in spam or promotions. With real-time optimization, AI-powered sending algorithms, and domain reputation management, you can deliver messages that drive engagement at scale.",
      keyBenefits: [
        "99.9% average deliverability rate",
        "Smart sending based on recipient behavior",
        "Advanced spam filter testing & bounce handling",
        "Domain authentication & IP warming",
        "Real-time deliverability analytics"
      ],
      stats: [
        { value: "50M+", label: "Emails delivered monthly" },
        { value: "99.2%", label: "Average deliverability" },
        { value: "<0.1%", label: "Complaint rate" }
      ],
      demoImage: "/api/placeholder/600/400",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 'whatsapp-bulk',
      icon: MessageCircle,
      title: "WhatsApp Bulk Sender",
      subtitle: "Engage With Your Audience Where They Are Active Mostly",
      description: "With Chatriox’s WhatsApp bulk sender, businesses can deliver personalized messages, product updates, and promotions directly to customer inboxes. Reach thousands of users in one click while maintaining compliance and boosting engagement.",
      keyBenefits: [
        "95%+ message open rates",
        "Multimedia message support",
        "Template management & approval",
        "Auto-response capabilities",
        "Contact opt-in management",
        "Compliance with WhatsApp policies"
      ],
      stats: [
        { value: "95%", label: "Average open rate" },
        { value: "2.5x", label: "Higher engagement" },
        { value: "24/7", label: "Automated responses" }
      ],
      demoImage: "/api/placeholder/600/400",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: 'lead-scraper',
      icon: Search,
      title: "Email & Lead Scraper",
      subtitle: "Find Verified Leads in Every Seconds",
      description: "Fuel your outreach with accurate contact data. Chatriox’s lead scraper tool helps you to discover high-quality prospects from the web, verify their emails instantly, and build a reliable list for campaigns.",
      keyBenefits: [
        "Multi-source lead discovery",
        "Real-time contact verification",
        "Company and contact enrichment",
        "GDPR compliant data collection",
        "Advanced filtering and targeting"
      ],
      stats: [
        { value: "95%", label: "Data accuracy rate" },
        { value: "10M+", label: "Contacts database" },
        { value: "50+", label: "Data sources" }
      ],
      demoImage: "/api/placeholder/600/400",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 'email-verifier',
      icon: ShieldCheck,
      title: "Email Validator",
      subtitle: "Clean your lists with 99.9% accuracy",
      description: "Our Email Validator removes invalid, risky, duplicate, and even temporary or dummy emails—helping you maintain a clean, high-performing email list. It ensures maximum deliverability by validating email addresses in real-time.",
      keyBenefits: [
        "99.9% verification accuracy",
        "Real-time and bulk verification",
        "Duplicate detection and removal",
        "Risk assessment and scoring",
        "Detailed verification reports"
      ],
      stats: [
        { value: "99.9%", label: "Verification accuracy" },
        { value: "1M+", label: "Emails verified daily" },
        { value: "50ms", label: "Average response time" }
      ],
      demoImage: "/api/placeholder/600/400",
      gradient: "from-orange-500 to-red-500"
    },
    {
      id: 'ai-templates',
      icon: Sparkles,
      title: "AI Template Builder",
      subtitle: "Create Winning Campaigns Instantly",
      description: "With our AI-powered template builder, you can generate personalized email templates and WhatsApp templates in seconds. No coding or manual designing required—just give a prompt and build exactly what you want. Our system analyzes customer behavior and recommends the best-performing templates to maximize conversions effortlessly.",
      keyBenefits: [
        "AI-powered content generation",
        "Industry-specific templates",
        "Personalization at scale",
        "A/B testing automation",
        "Performance optimization",
        "Multi-language support"
      ],
      stats: [
        { value: "10x", label: "Faster content creation" },
        { value: "40%", label: "Better open rates" },
        { value: "25%", label: "Higher conversions" }
      ],
      demoImage: "/api/placeholder/600/400",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      id: 'analytics',
      icon: BarChart3,
      title: "Deep Insights Analytics",
      subtitle: "Turn Data Into Smarter Decisions",
      description: "Our predictive analytics engine goes beyond reporting — it forecasts customer behavior, campaign performance, and engagement trends. With real-time insights, you can optimize strategies before launching and always stay one step ahead.",
      keyBenefits: [
        "Real-time performance tracking",
        "Predictive analytics and forecasting",
        "Custom dashboard creation",
        "Automated report generation",
        "ROI and revenue attribution",
        "Advanced segmentation insights"
      ],
      stats: [
        { value: "99.9%", label: "Data accuracy" },
        { value: "Real-time", label: "Updates" },
        { value: "50+", label: "Metrics tracked" }
      ],
      demoImage: "/api/placeholder/600/400",
      gradient: "from-teal-500 to-cyan-500"
    }
  ];

  const integrations = [
    { name: "Salesforce", logo: "/api/placeholder/80/40" },
    { name: "HubSpot", logo: "/api/placeholder/80/40" },
    { name: "Pipedrive", logo: "/api/placeholder/80/40" },
    { name: "Zapier", logo: "/api/placeholder/80/40" },
    { name: "Slack", logo: "/api/placeholder/80/40" },
    { name: "Microsoft", logo: "/api/placeholder/80/40" },
    { name: "Google", logo: "/api/placeholder/80/40" },
    { name: "Shopify", logo: "/api/placeholder/80/40" }
  ];

  const additionalFeatures = [
    {
      icon: Globe,
      title: "Global Compliance",
      description: "GDPR, CCPA, and international compliance built-in"
    },
    {
      icon: Zap,
      title: "API Access",
      description: "Full REST API with webhooks and real-time data"
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      description: "SOC 2 Type II certified with advanced encryption"
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "AI-powered insights and performance predictions"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
          <div className="container-custom">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-electric/10 text-electric rounded-full text-sm font-medium mb-6">
                <Zap className="w-4 h-4 mr-2" />
                Complete Marketing Platform
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-navy mb-6">
                Powerful Features for Effortless <span className="gradient-text">Marketing Automation</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
<b>Chatriox is an AI-powered marketing platform that helps businesses grow smarter and faster.</b> With bulk email, WhatsApp messaging, lead scraping, and email validation, we ensure better deliverability, higher ROI, and effortless customer engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary text-lg px-8 py-4">
                  Start Free Trial
                </button>
                <button className="btn-secondary text-lg px-8 py-4 group">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  See Features Demo
                </button>
              </div>
            </div>

            {/* Feature Stats */}
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-navy">6</div>
                <div className="text-sm text-gray-600">Integrated Tools</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-navy">99.2%</div>
                <div className="text-sm text-gray-600">Deliverability Rate</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-navy">50M+</div>
                <div className="text-sm text-gray-600">Messages Sent Monthly</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-navy">100K+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Navigation */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-24">
              {mainFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div key={feature.id} className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                    {/* Content */}
                    <div className={`space-y-8 ${!isEven ? 'lg:col-start-2' : ''}`}>
                      <div>
                        <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                          {feature.title}
                        </h2>
                        <h3 className="text-xl text-blue-600 font-semibold mb-6">
                          {feature.subtitle}
                        </h3>
                        <p className="text-lg text-gray-600 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>

                      {/* Key Benefits */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Benefits:</h4>
                        <ul className="space-y-3">
                          {feature.keyBenefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-6">
                        {feature.stats.map((stat, statIndex) => (
                          <div key={statIndex} className="text-center">
                            <div className="text-2xl font-bold text-gray-900 mb-1">
                              {stat.value}
                            </div>
                            <div className="text-sm text-gray-600">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300">
                          Try {feature.title}
                        </button>
                        <button className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded-xl transition-all duration-300 group">
                          Learn More
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform inline" />
                        </button>
                      </div>
                    </div>

                    {/* Demo Image */}
                    <div className={`relative ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <img
                          src={feature.demoImage}
                          alt={`${feature.title} demo`}
                          className="w-full h-96 object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-20`}></div>
                        
                        {/* Live Demo Badge */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium text-gray-900">Live Demo</span>
                          </div>
                        </div>

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <button className="w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110">
                            <Play className="w-6 h-6 text-gray-900 ml-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* Additional Features Grid */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-navy mb-6">
                Built for Enterprise
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Advanced features and capabilities that make Chatriox the choice for 
                growing businesses and enterprise organizations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 card-hover"
                  >
                    <div className="w-12 h-12 bg-electric/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-electric" />
                    </div>
                    <h3 className="text-lg font-semibold text-navy mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-navy mb-6">
                Excellent Integrations
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Connect Chatriox with your existing tools and workflows. 
                Native integrations with popular CRMs, analytics platforms, and productivity tools.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              {integrations.map((integration, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 w-full flex items-center justify-center"
                >
                  <img
                    src={integration.logo}
                    alt={`${integration.name} integration`}
                    className="h-8 object-contain opacity-60 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="btn-secondary">
                View All Integrations
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section-padding bg-navy text-white">
          <div className="container-custom text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Simplify Your Marketing?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
 Start your free trial today and experience how Chatriox helps businesses worldwide send smarter emails, connect through WhatsApp, and grow with AI-powered automation.            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary bg-electric text-white hover:bg-electric/90">
                Start Free Trial
              </button>
              <button className="btn-outline border-white text-white hover:bg-white hover:text-navy">
                Schedule Demo
              </button>
            </div>
            <p className="text-sm mt-6 opacity-80">
              3-day free trial • No credit card required • Full feature access
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Features;
