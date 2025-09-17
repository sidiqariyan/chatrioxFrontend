import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0); // First question expanded by default

  const faqs = [
    {
      question: "How do I send unlimited emails without getting banned?",
      answer: "Chatriox uses advanced email warming and deliverability technology to ensure your campaigns remain safe and effective."
    },
    {
      question: "How do I scrape valid emails?",
      answer: " Our scraper automatically verifies every contact before adding it to your list, so you only reach real, active prospects."
    },
    {
      question: "Can I target specific industries or regions?",
      answer: "Yes — Chatriox lets you filter scraping results and campaigns to match your exact audience."
    },
    {
      question: "Can I integrate Chatriox with my existing CRM and marketing tools?",
      answer: "Yes, Chatriox offers extensive integrations with popular CRMs like Salesforce, HubSpot, Pipedrive, and Zoho. We also integrate with marketing automation platforms, analytics tools, and webhooks for custom integrations. Our API allows for seamless data synchronization and workflow automation across your existing tech stack."
    },
    {
      question: "What kind of analytics and reporting does Chatriox provide?",
      answer: "Chatriox provides comprehensive real-time analytics including open rates, click-through rates, conversion tracking, revenue attribution, and ROI calculations. Our dashboard offers customizable reports, A/B testing results, audience insights, and predictive analytics. You can export data, schedule automated reports, and track performance across all channels from a single interface."
    },
    {
      question: "How does the AI Template Builder work and what content can it create?",
      answer: "Our AI Template Builder uses advanced natural language processing to create personalized email and WhatsApp templates. It can generate subject lines, email content, follow-up sequences, and personalized messages based on your industry, target audience, and campaign goals. The AI learns from your successful campaigns to improve content quality and conversion rates over time."
    },
    {
      question: "What security measures does Chatriox implement to protect my data?",
      answer: "Chatriox implements enterprise-grade security including 256-bit SSL encryption, SOC 2 Type II compliance, GDPR compliance, and regular security audits. Your data is stored in secure, geographically distributed data centers with backup and disaster recovery protocols. We use multi-factor authentication, role-based access controls, and maintain strict data handling policies."
    },
    {
      question: "What support and onboarding do you provide for new users?",
      answer: "New users receive comprehensive onboarding including a dedicated setup specialist, live training sessions, and access to our knowledge base. We provide 24/7 customer support via chat, email, and phone. Premium plans include a dedicated account manager, custom training sessions, and priority support with guaranteed response times."
    },
    {
      question: "Can I try Chatriox before committing to a paid plan?",
      answer: "Absolutely! We offer a 14-day free trial with full access to all features, no credit card required. During the trial, you can send up to 1,000 emails, verify 500 contacts, and explore all platform capabilities. Our team is available to help you set up campaigns and optimize your strategy during the trial period."
    },
    {
      question: "How does pricing work and are there any hidden fees?",
      answer: "Chatriox offers transparent, usage-based pricing with no hidden fees. Plans are based on the number of contacts and emails sent per month. All features are included in every plan, with higher tiers offering increased limits and priority support. You can upgrade, downgrade, or cancel anytime. We also offer custom enterprise pricing for high-volume users."
    }
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Top CTA */}
        <div className="text-center mt-16 mb-28">
          <div className="bg-gradient-to-r from-electric/5 to-mint/5 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-navy mb-4">
              Stop Wasting Hours on Manual Outreach — Let Chatriox Do the Work
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of founders and CEOs already automating their marketing, 
              generating unlimited leads, and closing more deals with less effort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#get-started" className="btn-primary">
                Start Free Trial
              </a>
              <a href="#demo" className="btn-secondary">
                Schedule Demo
              </a>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-electric/10 text-electric rounded-full text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4 mr-2" />
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Got Questions? We've Got Answers
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Everything you need to know about Chatriox and how it can transform your marketing outreach.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-electric focus:ring-offset-2 rounded-2xl"
                  aria-expanded={activeIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="text-lg lg:text-xl font-semibold text-navy pr-8">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-6 h-6 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                      activeIndex === index ? 'rotate-180 text-electric' : ''
                    }`}
                  />
                </button>
                
                <div
                  id={`faq-answer-${index}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-8 pb-6">
                    <div className="border-t border-gray-200 pt-6">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
