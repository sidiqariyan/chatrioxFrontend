import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Solutions = () => {
  const industries = [
    {
      name: "SaaS & Technology",
      description: "Boost user growth and retention with intelligent campaigns",
      icon: "💻",
      metrics: { 
        users: "1000K+", 
        growth: "300%", 
        roi: "15x" 
      },
      metricLabels: {
        users: "users reached",
        growth: "growth achieved", 
        roi: "ROI delivered"
      },
      challenges: [
        {
          title: "Low Open & Click Rates",
          description: "Overcrowded inboxes, spam filters, and poor subject lines reduce campaign effectiveness."
        },
        {
          title: "Deliverability Issues", 
          description: "Emails ending up in spam because of weak domain authentication."
        },
        {
          title: "Real-Time Accuracy",
          description: "Lag in data updates can cause wrong decisions and missed opportunities."
        }
      ],
      solutions: [
        {
          title: "AI Subject Line Optimizer",
          description: "Tests & suggests subject lines proven to boost open rates."
        },
        {
          title: "Engagement-Based Sending",
          description: "Chatriox learns when each contact opens emails & auto-sends at that time."
        },
        {
          title: "A/B Testing Built-In",
          description: "Instantly compare versions of subject lines, CTAs, or email design."
        },
        {
          title: "Spam Score Analyzer",
          description: "Flags risky words or formatting before sending."
        },
        {
          title: "Live Data Sync",
          description: "Pulls data instantly from Email & WhatsApp campaigns."
        },
        {
          title: "Unified Dashboard",
          description: "One place to track emails, WhatsApp campaigns, leads, and conversions."
        },
        {
          title: "AI-Insights Engine",
          description: "Converts raw numbers into clear recommendations (e.g., 'Send this campaign at 11 AM for +20% engagement')."
        }
      ]
    },
    {
      name: "E-commerce & Retail",
      description: "Maximize sales, boost customer engagement, and drive repeat business", 
      icon: "🛍️",
      metrics: { 
        sales: "$2M+", 
        conversion: "45%", 
        retention: "85%" 
      },
      metricLabels: {
        sales: "in sales influenced",
        conversion: "conversion uplift achieved",
        retention: "customer retention delivered"
      },
      challenges: [
        {
          title: "Cart Abandonment",
          description: "A large percentage of customers leave without completing purchases, directly impacting revenue."
        },
        {
          title: "Low Customer Loyalty",
          description: "With so many options available, retaining buyers is harder than acquiring them."
        },
        {
          title: "Limited Cross-Selling Opportunities",
          description: "Without personalization, brands miss the chance to upsell or recommend relevant products."
        }
      ],
      solutions: [
        {
          title: "Automated WhatsApp Order Updates",
          description: "Real-time confirmations, shipping alerts, and delivery notifications keep customers informed and reduce drop-offs."
        },
        {
          title: "Personalized Product Recommendations",
          description: "AI-powered suggestions based on browsing and purchase behavior increase average order value."
        },
        {
          title: "Win-Back & Loyalty Campaigns",
          description: "Automated re-engagement campaigns bring back dormant customers and reward repeat buyers."
        },
        {
          title: "Omnichannel Tracking",
          description: "Unified dashboard to monitor email, WhatsApp, and SMS campaigns—making it easy to see what drives sales."
        },
        {
          title: "AI Engagement Insights",
          description: "Predicts the best time and channel to reach each shopper, boosting conversions and retention."
        }
      ]
    },
    {
      name: "Marketing Agencies",
      description: "Manage multiple clients with efficiency and scale",
      icon: "🎯", 
      metrics: { 
        clients: "100+", 
        efficiency: "10x", 
        satisfaction: "98%" 
      },
      metricLabels: {
        clients: "active clients supported",
        efficiency: "operational efficiency achieved",
        satisfaction: "client satisfaction delivered"
      },
      challenges: [
        {
          title: "Handling multiple client accounts",
          description: "Agencies juggle dozens of brands at once, making it hard to keep workflows streamlined and error-free."
        },
        {
          title: "Demonstrating ROI",
          description: "Clients expect clear proof of campaign performance, and without transparent reporting, retention suffers."
        },
        {
          title: "Scaling campaign execution",
          description: "As client bases grow, manual processes slow down delivery, limit creativity, and increase costs."
        }
      ],
      solutions: [
        {
          title: "White-Label Dashboards",
          description: "Present branded dashboards to clients, reinforcing your agency's identity while delivering clear insights."
        },
        {
          title: "Centralized Reporting",
          description: "All campaign metrics across email, WhatsApp, and lead generation in one unified view—ready to share instantly."
        },
        {
          title: "Bulk Campaign Management",
          description: "Launch and manage campaigns for multiple clients simultaneously without losing accuracy or speed."
        },
        {
          title: "AI Performance Insights",
          description: "Automated recommendations highlight which campaigns drive the highest ROI, helping agencies prove value with data."
        },
        {
          title: "Scalable Workflows",
          description: "From onboarding new clients to managing hundreds of campaigns, Chatriox adapts as your agency grows."
        }
      ]
    },
    {
      name: "FinTech & Financial Services",
      description: "Build trust with secure, compliant communication",
      icon: "🏦",
      metrics: { 
        compliance: "100%", 
        trust: "95%", 
        engagement: "60%" 
      },
      metricLabels: {
        compliance: "compliance maintained",
        trust: "customer trust achieved",
        engagement: "engagement rates delivered"
      },
      challenges: [
        {
          title: "Navigating regulatory requirements",
          description: "Constantly changing compliance laws make it difficult to ensure every message follows standards like GDPR, PCI DSS, and RBI guidelines."
        },
        {
          title: "Establishing customer trust",
          description: "Financial communication must prove credibility; even one weak email can harm brand reputation."
        },
        {
          title: "Driving customer education",
          description: "Complex products (loans, investments, insurance) need simplified, consistent education to boost adoption and reduce churn."
        }
      ],
      solutions: [
        {
          title: "GDPR-Compliant Messaging",
          description: "Every email, WhatsApp message, and campaign is auto-checked against compliance rules, so you stay fully aligned with global financial regulations."
        },
        {
          title: "Secure Communication Workflows",
          description: "End-to-end encryption and verified sender domains ensure customers know messages truly come from you, not fraudsters."
        },
        {
          title: "Educational Email Programs",
          description: "Automated drip campaigns that break down complex financial products into simple, step-by-step communication, building confidence and knowledge."
        },
        {
          title: "Trust-Building Campaigns",
          description: "Personalized, data-driven messaging increases transparency, making customers more likely to engage and stay loyal."
        },
        {
          title: "Unified Compliance Dashboard",
          description: "One place to monitor delivery, engagement, and compliance reports — making audits and oversight effortless."
        }
      ]
    }
  ];

   const customHeadings = {
    "SaaS & Technology": "How Chatriox Accelerates SaaS & Technology",
    "E-commerce & Retail": "How Chatriox Helps E-Commerce & Retail Grow",
    "Marketing Agencies": "How Chatriox Empowers Marketing Agencies",
    "FinTech & Financial Services": "How Chatriox Builds Trust in FinTech & Financial Sector"
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
          <div className="container-custom text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-navy mb-6">
              Marketing Solutions for Every <span className="gradient-text">Industry</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From startups to enterprises, businesses worldwide rely on Chatriox to 
              unlock growth and achieve marketing success.            
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom">
            {/* 2x2 Grid Layout with equal heights */}
            <div className="grid lg:grid-cols-2 gap-8 xl:gap-12">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-6 lg:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                >
                  {/* Header Section - Fixed Height */}
                  <div className="text-center mb-8 flex-shrink-0">
                    <div className="text-4xl mb-4">{industry.icon}</div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-navy mb-3 min-h-[4rem] flex items-center justify-center">
                      {customHeadings[industry.name] || industry.name}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6 min-h-[3rem] flex items-center justify-center">{industry.description}</p>

                    {/* Metrics - Fixed Height */}
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(industry.metrics).map(([key, value]) => (
                        <div
                          key={key}
                          className="bg-gradient-to-br from-electric/10 to-electric/5 rounded-xl p-4 min-h-[5rem] flex flex-col justify-center"
                        >
                          <div className="text-xl lg:text-2xl font-bold text-electric mb-1">
                            {value}
                          </div>
                          <div className="text-xs lg:text-sm text-gray-700 font-medium">
                            {industry.metricLabels[key]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Challenges Section - Fixed Height */}
                  <div className="mb-8 flex-shrink-0">
                    <h3 className="text-xl font-bold text-navy mb-4 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      Key Challenges
                    </h3>
                    <div className="space-y-4 min-h-[12rem] flex flex-col justify-start">
                      {industry.challenges.map((challenge, i) => (
                        <div key={i} className="border-l-3 border-red-200 pl-4">
                          <h4 className="font-semibold text-navy mb-1 text-sm">
                            {challenge.title}
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {challenge.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Solutions Section - Flexible Height to Fill Space */}
                  <div className="mb-6 flex-grow">
                    <h3 className="text-xl font-bold text-navy mb-4 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      How Chatriox Delivers
                    </h3>
                    <div className="space-y-4 flex-grow">
                      {industry.solutions.slice(0, 8).map((solution, i) => (
                        <div key={i} className="border-l-3 border-green-200 pl-4">
                          <h4 className="font-semibold text-electric mb-1 text-sm">
                            {solution.title}
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {solution.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Section - Always at Bottom */}
                  <div className="pt-6 border-t text-center flex-shrink-0 mt-auto">
                    <button className="btn-primary text-sm px-6 py-3 inline-flex items-center">
                      👉 See {industry.name} Case Study
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Solutions;