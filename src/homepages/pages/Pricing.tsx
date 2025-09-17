import React, { useState } from 'react';
import { Check, X, Star, Zap, Crown, Users, ArrowRight, HelpCircle, Shield, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small businesses beginning their outreach journey.",
      monthlyPrice: 29,
      yearlyPrice: 290,
      savings: "2 months free",
      icon: Zap,
      color: "electric",
      features: [
        "Send up to 2,500 bulk emails/month",
        "1,000 WhatsApp bulk messages/month",
        { text: "Basic ", bold: "email validation", rest: " to reduce bounce rate" },
        { text: "Access to ", bold: "lead scraper", rest: " tools" },
        "Pre-built email templates & automation workflows",
        "Basic analytics",
      ],
      cta: "Start Free Trial",
      popular: false
    },
    {
      name: "Professional",
      description: "Designed for growing teams & agencies who need advanced automation.",
      monthlyPrice: 99,
      yearlyPrice: 990,
      savings: "2 months free",
      icon: Crown,
      color: "mint",
      features: [
        "25,000 emails/month",
        "5,000 WhatsApp messages/month",
        { bold: "Advanced email validator", rest: " & verification reports" },
        { bold: "Email scraper", rest: " with larger data extraction capacity" },
        "A/B testing & advanced segmentation",
        "Detailed analytics & campaign reporting",
        "Customizable workflows & API access",
        "Priority support"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      description: "Built for large organizations with custom outreach needs.",
      monthlyPrice: 299,
      yearlyPrice: 2990,
      savings: "2 months free",
      icon: Users,
      color: "purple",
      features: [
        "Unlimited bulk email campaigns",
        "Unlimited WhatsApp bulk messages",
        { text: "Premium ", bold: "email validation", rest: " & fraud detection" },
        { text: "Advanced ", bold: "lead scraping", rest: " for high-volume prospecting" },
        "Dedicated account manager & API integrations",
        "Real-time reporting dashboards",
        "Enterprise-level security",
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  const faqs = [
    {
      question: "Do you offer a free trial?",
      answer: "Yes – every plan includes a 3-day free trial with full access to our bulk email sender, WhatsApp bulk sender, email validator, and lead scraper. No credit card required."
    },
    {
      question: "Can I upgrade my plan anytime?",
      answer: "Absolutely! Scale up or down anytime. Whether you need more email sends, lead scraping credits, or WhatsApp messages – you’re in control."
    },
    {
      question: "What if I exceed my limits?",
      answer: "You’ll never lose progress. Simply upgrade your plan or add extra credits for emails, WhatsApp, or scraping."
    },
    {
      question: "Do you offer refunds?",
      answer: " Yes – 30-day money-back guarantee for annual plans + 7-day guarantee for monthly."
    },
  ];


  const getPrice = (plan) => {
    return isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  };

  const formatPrice = (price) => {
    if (isYearly) {
      return `$${price}`;
    }
    return `$${price}`;
  };

  const renderFeature = (feature) => {
    if (typeof feature === 'string') {
      return <span className="text-gray-700">{feature}</span>;
    }
    
    return (
      <span className="text-gray-700">
        {feature.text && feature.text}
        {feature.bold && <span className="font-bold">{feature.bold}</span>}
        {feature.rest && feature.rest}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto mb-12">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Choose Your Growth Plan –With Scalable <span className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">Bulk Email, WhatsApp & Lead Generation Tools</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Start your 3-day free trial and unlock powerful marketing automation. Our plans are built to help businesses of every size send bulk emails, validate contacts, scrape leads, and run WhatsApp campaigns with ease. No hidden costs. No surprises. Just growth.
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center mb-12">
              <span className={`mr-3 font-medium ${!isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isYearly ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isYearly ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`ml-3 font-medium ${isYearly ? 'text-gray-900' : 'text-gray-500'}`}>
                Yearly
              </span>
              {isYearly && (
                <span className="ml-3 px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
                  Save 20%
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {plans.map((plan, index) => {
                const IconComponent = plan.icon;
                const colorClasses = {
                  electric: 'bg-blue-100 text-blue-600',
                  mint: 'bg-green-100 text-green-600', 
                  purple: 'bg-purple-100 text-purple-600'
                };
                
                return (
                  <div
                    key={plan.name}
                    className={`relative bg-white rounded-3xl border-2 p-8 transition-all duration-300 hover:shadow-xl ${
                      plan.popular 
                        ? 'border-blue-600 shadow-xl scale-105' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                          <Star className="w-4 h-4 mr-2" />
                          Most Popular
                        </div>
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="text-center mb-8">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${colorClasses[plan.color]}`}>
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600">{plan.description}</p>
                    </div>

                    {/* Pricing */}
                    <div className="text-center mb-8">
                      <div className="flex items-baseline justify-center mb-2">
                        <span className="text-5xl font-bold text-gray-900">
                          {formatPrice(getPrice(plan))}
                        </span>
                        <span className="text-gray-500 ml-2">
                          /{isYearly ? 'year' : 'month'}
                        </span>
                      </div>
                      {isYearly && (
                        <p className="text-green-500 font-medium">{plan.savings}</p>
                      )}
                    </div>

                    {/* CTA Button */}
                    <div className="mb-8">
                      <button className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                        plan.popular
                          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}>
                        {plan.cta}
                      </button>
                    </div>

                    {/* Features */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Everything included:</h4>
                      <ul className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            {renderFeature(feature)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* Trust Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Enterprise Security</h3>
                <p className="text-gray-600">SOC 2 Type II certified with bank-level encryption and compliance.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">99.9% Uptime</h3>
                <p className="text-gray-600">Reliable service backed by SLA guarantees and 24/7 monitoring.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">24/7 Support</h3>
                <p className="text-gray-600">Expert help when you need it, with dedicated account managers for Enterprise.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Pricing FAQs
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Common questions about our pricing and plans.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <HelpCircle className="w-5 h-5 text-blue-600 mr-3" />
                    {faq.question}
                  </h3>
                  <p className="text-gray-700 leading-relaxed pl-8">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-12 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Transform Your Marketing?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
Join 100,000+ businesses using Chatriox to reach more prospects, validate leads, and convert faster.              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Start 3-Day Free Trial
                </button>
                <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                  Schedule Demo
                </button>
              </div>
              <p className="text-sm mt-6 opacity-80">
                No credit card required • Setup in 2 minutes • Cancel anytime
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;