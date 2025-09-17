import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const categories = [
  {
    title: 'Getting Started',
    desc: 'Set up your first bulk email or WhatsApp campaign — step-by-step.'
  },
  {
    title: 'Email Marketing',
    desc: 'Build, send, and optimize campaigns with email validation and deliverability tips.'
  },
  {
    title: 'WhatsApp Marketing',
    desc: 'Templates, limits, Business API setup, and automation best practices.'
  },
  {
    title: 'Lead Generation',
    desc: 'Scraping, verification, enrichment and lead hygiene practices.'
  },
  {
    title: 'Account Settings',
    desc: 'Billing, credits, user management and preferences.'
  },
  {
    title: 'API Documentation',
    desc: 'Developer reference for bulk sending, scraping and validation APIs.'
  }
];

const popularArticles = [
  'How to Set Up Your First Bulk Email Campaign',
  'Improving Email Deliverability with Smart Validation',
  'WhatsApp Bulk Sender: Business API Setup Guide',
  'Lead Scraper Best Practices: Extract Quality Leads Safely',
  'Understanding Analytics & Campaign Reporting'
];

const tutorials = [
  { title: 'Platform Overview', subtitle: 'Walkthrough of bulk email sender, email validator, and lead scraper.' },
  { title: 'Creating Your First Email Campaign', subtitle: 'Build, test, and optimize campaigns.' },
  { title: 'WhatsApp Marketing Fundamentals', subtitle: 'Scale outreach with bulk messaging.' },
  { title: 'Lead Generation & Verification', subtitle: 'Master scraping and validating leads.' }
];

export default function HelpCenter() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header />

      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-navy mb-4">
              Chatriox Help Center
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Find answers, watch tutorials and learn how to maximise your bulk email, WhatsApp and
              lead generation workflow. Search our docs, FAQs and guides to unlock Chatriox.
            </p>


            <p className="text-sm text-gray-500 mt-4">Need faster help? Try Live Chat or our 24/7 support.</p>
          </div>
        </section>

        {/* Quick Access */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-4 gap-6">
              <div className="col-span-2 lg:col-span-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-navy mb-2">Watch Tutorials</h3>
                  <p className="text-sm text-gray-600">Step-by-step video guides on bulk email, WhatsApp marketing and lead scraping.</p>
                </div>
                <div className="mt-6">
                  <a href="#tutorials" className="text-sm font-medium text-electric">Browse tutorials →</a>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-navy mb-2">Live Chat Support</h3>
                <p className="text-sm text-gray-600">Real-time help from our expert team for urgent issues.</p>
                <div className="mt-6"><button className="btn-outline">Start chat</button></div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-navy mb-2">Email Support</h3>
                <p className="text-sm text-gray-600">Send technical questions anytime — we reply quickly.</p>
                <div className="mt-6"><a href="mailto:support@chatriox.com" className="text-sm font-medium text-electric">Email support →</a></div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-navy mb-2">API Documentation</h3>
                <p className="text-sm text-gray-600">Developer-friendly docs to automate bulk sending and lead scraping.</p>
                <div className="mt-6"><a href="/docs" className="text-sm font-medium text-electric">Open API docs →</a></div>
              </div>
            </div>
          </div>
        </section>

        {/* Browse by Category + Popular */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-navy mb-4">Browse by Category</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {categories.map((c) => (
                    <div key={c.title} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                      <h4 className="font-semibold text-navy mb-1">{c.title}</h4>
                      <p className="text-sm text-gray-600">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-navy mb-3">Popular Articles</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  {popularArticles.map((a) => (
                    <li key={a} className="hover:underline">
                      <a href="#" className="block">{a}</a>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* Tutorials & Videos */}
        <section id="tutorials" className="section-padding">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-navy mb-4">Video Tutorials</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tutorials.map((t) => (
                <article key={t.title} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                  <div className="h-36 bg-gray-100 rounded-md mb-3 flex items-center justify-center">
                    <span className="text-sm text-gray-500">Video preview</span>
                  </div>
                  <h4 className="font-semibold text-navy text-sm mb-1">{t.title}</h4>
                  <p className="text-xs text-gray-600">{t.subtitle}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-navy mb-4">Frequently Asked Questions</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <summary className="cursor-pointer font-semibold text-navy">How do I set up my first bulk email campaign?</summary>
                <div className="mt-3 text-sm text-gray-600">Follow the Getting Started guide: create a sender profile, verify your domain, import contacts, design the email and run a test before sending to your list.</div>
              </details>

              <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <summary className="cursor-pointer font-semibold text-navy">Why are my emails going to spam?</summary>
                <div className="mt-3 text-sm text-gray-600">Common causes include weak domain authentication (SPF/DKIM), low sender reputation and spammy content. Use the Spam Score Analyzer and the Email Validator to reduce risk.</div>
              </details>

              <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <summary className="cursor-pointer font-semibold text-navy">How does WhatsApp Business API integration work?</summary>
                <div className="mt-3 text-sm text-gray-600">We offer a step-by-step guide to register your business, verify the number and set up templates for bulk messaging. Reach out to support if you need onboarding help.</div>
              </details>

              <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <summary className="cursor-pointer font-semibold text-navy">How do I verify leads from the scraper?</summary>
                <div className="mt-3 text-sm text-gray-600">Run scraped lists through the Email Validator and remove duplicates. We recommend enrichment and a small manual sample check before launching campaigns.</div>
              </details>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-custom text-center">
            <div className="bg-electric/5 border border-electric/20 rounded-2xl p-8 inline-block">
              <h3 className="text-2xl font-bold text-navy mb-2">Still need help?</h3>
              <p className="text-sm text-gray-600 mb-4">Our support team is available 24/7 with an average response time under 2 hours.</p>
              <div className="flex items-center justify-center gap-3">
                <button className="btn-primary px-6 py-3">Contact Support</button>
                <a href="/docs" className="btn-outline px-6 py-3">Open Documentation</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
