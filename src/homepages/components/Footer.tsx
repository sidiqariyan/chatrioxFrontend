import React, { useState } from 'react';
import { 
  Mail, 
  Twitter, 
  Linkedin, 
  Github, 
  Instagram,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 3000);
    setEmail('');
  };

  const footerSections = [
    {
      title: "Product",
      links: [
        { name: "Bulk Email Sender", href: "#email" },
        { name: "WhatsApp Bulk Sender", href: "#whatsapp" },
        { name: "Lead Scraper", href: "#leads" },
        { name: "Email Verifier", href: "#verifier" },
        { name: "AI Template Builder", href: "#templates" },
        { name: "Analytics", href: "#analytics" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "#careers" },
        { name: "Press", href: "#press" },
        { name: "Contact", href: "#contact" },
        { name: "Partners", href: "#partners" },
        { name: "Affiliate Program", href: "#affiliates" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Help Center", href: "#help" },
        { name: "API Documentation", href: "#api" },
        { name: "Integrations", href: "#integrations" },
        { name: "Blog", href: "#blog" },
        { name: "Case Studies", href: "#cases" },
        { name: "Webinars", href: "#webinars" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "#privacy" },
        { name: "Terms of Service", href: "#terms" },
        { name: "GDPR Compliance", href: "#gdpr" },
        { name: "Security", href: "#security" },
        { name: "Trust & Safety", href: "#trust" },
        { name: "Status Page", href: "#status" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "#twitter" },
    { name: "LinkedIn", icon: Linkedin, href: "#linkedin" },
    { name: "Instagram", icon: Instagram, href: "#instagram" },
    { name: "GitHub", icon: Github, href: "#github" }
  ];

  const quickLinks = [
    { name: "Pricing", href: "#pricing" },
    { name: "Documentation", href: "#docs" },
    { name: "API", href: "#api" },
    { name: "Status", href: "#status" },
    { name: "Trust & Security", href: "#security" }
  ];

  return (
    <footer className="bg-navy text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid lg:grid-cols-6 gap-12">
          {/* Company Info & Newsletter */}
          <div className="lg:col-span-2 space-y-8">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-electric to-mint rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-heading font-bold">
                Chatriox
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed max-w-md">
              The complete AI-powered outreach platform that helps businesses reach more prospects, 
              engage better, and convert faster with intelligent automation.
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Stay Updated</h4>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-l-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-electric focus:border-transparent"
                    required
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-electric hover:bg-electric/90 rounded-r-xl transition-colors duration-200 flex items-center"
                  >
                    {isSubscribed ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-400">
                  Get the latest updates on features, tips, and industry insights.
                </p>
              </form>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                      aria-label={social.name}
                    >
                      <IconComponent className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h4 className="text-lg font-semibold">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container-custom py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © 2024 Chatriox. All rights reserved.
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center lg:justify-end gap-6">
              {quickLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  {link.name}
                  {index < quickLinks.length - 1 && (
                    <span className="ml-6 text-gray-600">|</span>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>All systems operational</span>
              </div>
              <div>SOC 2 Type II Certified</div>
              <div>GDPR Compliant</div>
              <div>ISO 27001 Certified</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
