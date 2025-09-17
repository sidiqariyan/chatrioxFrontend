import React from 'react';
import {
  Users,
  Target,
  Globe,
  Award,
  Heart,
  Zap,
  Shield,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import team1 from '../media/team1.png';
import team2 from '../media/team2.jpg';
import team3 from '../media/team3.jpg';
import team4 from '../media/team4.jpg';

const About = () => {
  const teamMembers = [
    {
      name: "Ariyan Sidiq",
      role: "CEO & Founder",
      bio: "Visionary leader driving innovation and growth. Passionate about building cutting-edge solutions.",
      image: team1,
      linkedin: "#"
    },
    {
      name: "Basir Sidiq",
      role: "VP of Marketing",
      bio: "Marketing strategist with expertise in brand development and customer acquisition.",
      image: team2,
      linkedin: "#"
    },
    {
      name: "Munir Sidiq",
      role: "VP of Management",
      bio: "Operations expert focused on streamlining processes and team optimization.",
      image: team3,
      linkedin: "#"
    },
    {
      name: "Amaan Khan",
      role: "VP of SEO & Digital Strategy",
      bio: "SEO specialist and digital marketing expert driving organic growth and online visibility.",
      image: team4,
      linkedin: "#"
    }
  ];

const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make starts with 'How does this help our customers succeed?'"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We push the boundaries of what's possible in marketing automation and AI."
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "We protect our customers' data like it's our own. Security is not negotiable."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Great things happen when diverse minds work together towards a common goal."
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Founded",
      description: "Chatriox was born from the frustration of poor email deliverability"
    },
    {
      year: "2021",
      title: "First 1,000 Users",
      description: "Reached our first milestone with revolutionary email verification"
    },
    {
      year: "2022",
      title: "WhatsApp Integration",
      description: "Launched WhatsApp bulk messaging, expanding beyond email"
    },
    {
      year: "2023",
      title: "AI-Powered Features",
      description: "Introduced AI template builder and predictive analytics"
    },
    {
      year: "2024",
      title: "100K+ Customers",
      description: "Crossed 100,000 businesses trusting Chatriox worldwide"
    }
  ];

  const stats = [
    { value: "100K+", label: "Active Customers" },
    { value: "150+", label: "Countries Served" },
    { value: "50M+", label: "Messages Sent Monthly" },
    { value: "99.2%", label: "Customer Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
          <div className="container-custom text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-5xl lg:text-6xl font-bold text-navy mb-6">
                About <span className="gradient-text">Chatriox</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We’re on a mission to make advanced marketing automation accessible to every business. 
                With enterprise-grade tools, we empower companies to reach more customers, strengthen engagement, and accelerate growth.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-electric mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-navy">Our Story</h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
Chatriox was founded with a simple vision: to make email marketing and customer outreach more accessible, affordable, and effective for every business.
                  </p>
                  <p>
Our founders recognized a major challenge in the market—businesses were struggling with expensive tools, poor deliverability, and low engagement. Determined to create a better solution, we built Chatriox, an AI-powered platform offering bulk email sender, WhatsApp bulk sender, lead scraping, and email validation services. Designed to be simple yet powerful, Chatriox is easy to use for small businesses while scalable enough for enterprises—helping everyone achieve higher engagement effortlessly.
                  </p>
                  <p>
Today, Chatriox powers outreach for over 100,000 businesses worldwide from solo entrepreneurs to Fortune 500 companies. With advanced automation, superior deliverability, and a lifetime free plan, we’ve become one of the most trusted platforms for businesses seeking real, sustainable growth.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-electric/10 to-mint/10 rounded-3xl p-8">
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <h3 className="text-xl font-bold text-navy mb-4">Our Mission</h3>
                    <p className="text-gray-700 mb-6">
Founders and business owners are always busy, no matter the size of their company. That’s why we built Chatriox — an AI-powered automation tool that makes marketing effortless, removes the need for endless brainstorming, and saves time so businesses can focus on growth
                    </p>
                    <h3 className="text-xl font-bold text-navy mb-4">Our Vision</h3>
                    <p className="text-gray-700">
To make marketing simple and effective for every business, where smart automation helps companies connect with customers instantly, effortlessly and without any limits.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-navy mb-6">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide everything we do and every decision we make.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div key={index} className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 bg-electric/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-electric" />
                    </div>
                    <h3 className="text-xl font-bold text-navy mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-navy mb-6">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The passionate people behind Chatriox who are dedicated to your success.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center group">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 w-32 h-32 rounded-full mx-auto bg-gradient-to-br from-electric/20 to-mint/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">{member.name}</h3>
                  <p className="text-electric font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <div className="bg-gradient-to-r from-electric/5 to-mint/5 rounded-2xl p-8 max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-navy mb-4">Join Our Team</h3>
                <p className="text-gray-600 mb-6">
                  We're always looking for talented people who share our mission.
                  Check out our open positions and help us build the future of marketing automation.
                </p>
                <button className="btn-primary">
                  View Open Positions
                </button>
              </div>
            </div>
          </div>
        </section>


        {/* Recognition Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-navy mb-6">Recognition & Awards</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We're honored to be recognized by industry leaders and customers alike.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">SaaS Awards 2024</h3>
                <p className="text-gray-600">Best Email Marketing Platform</p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Star className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">G2 Leader</h3>
                <p className="text-gray-600">Top Performer in Email Marketing</p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">Inc. 5000</h3>
                <p className="text-gray-600">Fastest Growing Companies</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding bg-navy text-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
                <p className="text-xl mb-8 opacity-90">
                  Have questions about Chatriox or want to learn more?
                  We'd love to hear from you.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="opacity-80">hello@chatriox.com</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div className="opacity-80">+1 (555) 123-4567</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Headquarters</div>
                      <div className="opacity-80">San Francisco, CA</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-white/20">
                    <span className="opacity-80">Founded</span>
                    <span className="font-semibold">2020</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/20">
                    <span className="opacity-80">Headquarters</span>
                    <span className="font-semibold">San Francisco, CA</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/20">
                    <span className="opacity-80">Team Size</span>
                    <span className="font-semibold">50+ Employees</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/20">
                    <span className="opacity-80">Funding</span>
                    <span className="font-semibold">$25M Series A</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="opacity-80">Customers</span>
                    <span className="font-semibold">100,000+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
