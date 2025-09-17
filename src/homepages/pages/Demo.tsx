import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  Play, 
  Star,
  ArrowRight,
  Phone,
  Video,
  Globe
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Demo = () => {
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    companySize: '',
    useCase: '',
    phone: ''
  });

  const timeSlots = [
    { id: '9am', time: '9:00 AM', available: true },
    { id: '10am', time: '10:00 AM', available: true },
    { id: '11am', time: '11:00 AM', available: false },
    { id: '2pm', time: '2:00 PM', available: true },
    { id: '3pm', time: '3:00 PM', available: true },
    { id: '4pm', time: '4:00 PM', available: true },
  ];

  const companySizes = [
    "1-10 employees",
    "11-50 employees", 
    "51-200 employees",
    "201-1000 employees",
    "1000+ employees"
  ];

  const useCases = [
    "Email Marketing",
    "WhatsApp Marketing",
    "Lead Generation",
    "Email Verification",
    "AI Content Creation",
    "Analytics & Reporting",
    "All Features"
  ];

  const demoFeatures = [
    {
      icon: CheckCircle,
      title: "Live Product Walkthrough",
      description: "Discover real campaigns and see how bulk email sending, WhatsApp automation, and lead scraping works"
    },
    {
      icon: Users,
      title: "Personalized Consultation",
      description: "Discuss your exact marketing challenges with our experts and explore tailored solutions"
    },
    {
      icon: Clock,
      title: "Quick Setup Demo",
      description: "Learn how to get started and run your first campaign in less than 30 minutes"
    }
  ];

  const testimonials = [
    {
      quote: "The demo showed us exactly how Chatriox could fix our deliverability issues with bulk email sending. We signed up immediately.",
      name: "Sarah Chen",
      title: "VP Marketing",
      company: "TechFlow",
      rating: 5
    },
    {
      quote: "The 30 minutes I spent here saved my team weeks of effort. The ROI calculator made it crystal clear how much we gain with Chatriox.",
      name: "Marcus Rodriguez", 
      title: "Growth Manager",
      company: "RetailBoost",
      rating: 5
    },
    {
      quote: "The personalized demo uncovered automation features we didn’t even know we needed. Absolute game-changer for our agency.",
      name: "Emily Watson",
      title: "CEO",
      company: "CloudVenture",
      rating: 5
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Demo booking:', { ...formData, timeSlot: selectedTimeSlot });
    // Handle form submission
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Content */}
              <div className="space-y-8">
                <div>
                  <div className="inline-flex items-center px-4 py-2 bg-electric/10 text-electric rounded-full text-sm font-medium mb-6">
                    <Video className="w-4 h-4 mr-2" />
                    Live Product Demo
                  </div>
                  <h1 className="text-5xl lg:text-6xl font-bold text-navy mb-6">
                    See Chatriox in <span className="gradient-text">Action</span>
                  </h1>
                  <p className="text-xl text-gray-600 leading-relaxed">
Book a personalized demo with our experts and see how Chatriox can transform your marketing. From bulk email sending to WhatsApp message automation, explore how businesses save time, increase engagement, and generate more qualified leads — all with AI-powered simplicity.
                  </p>
                </div>

                {/* Demo Features */}
                <div className="space-y-4">
                  {demoFeatures.map((feature, index) => {
                    const IconComponent = feature.icon;
                    return (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-electric" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-navy mb-1">{feature.title}</h3>
                          <p className="text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Trust Indicators */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-navy">30 min</div>
                      <div className="text-sm text-gray-600">Demo Duration</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-navy">100%</div>
                      <div className="text-sm text-gray-600">Personalized</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-navy">Free</div>
                      <div className="text-sm text-gray-600">No Commitment</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demo Video Preview */}
              <div className="relative">
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-electric/20 to-mint/20 flex items-center justify-center">
                    <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group">
                      <Play className="w-8 h-8 text-electric ml-1 group-hover:scale-110 transition-transform" />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-navy mb-2">Watch: 2-Minute Quick Overview</h3>
                    <p className="text-gray-600 text-sm">
See how Chatriox helps businesses simplify marketing automation, improve email deliverability, and boost ROI with AI-driven bulk messaging tools.                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-navy mb-6">
                  Book Your Personal Demo
                </h2>
                <p className="text-xl text-gray-600">
                  Choose a time that works for you and get a tailored demonstration of Chatriox features.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  {/* Calendar/Time Selection */}
                  <div className="p-8 border-r border-gray-200">
                    <h3 className="text-xl font-bold text-navy mb-6 flex items-center">
                      <Calendar className="w-5 h-5 mr-3 text-electric" />
                      Select Date & Time
                    </h3>
                    
                    {/* Calendar placeholder */}
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <div className="text-center mb-4">
                        <h4 className="font-semibold text-navy">December 2024</h4>
                      </div>
                      <div className="grid grid-cols-7 gap-2 text-center text-sm">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                          <div key={day} className="font-semibold text-gray-600 p-2">{day}</div>
                        ))}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                          <button
                            key={day}
                            className={`p-2 rounded-lg transition-colors ${
                              day === 15 ? 'bg-electric text-white' : 
                              day > 20 ? 'text-gray-400' : 'hover:bg-gray-200 text-gray-700'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <h4 className="font-semibold text-navy mb-4">Available Times (EST)</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.id}
                            onClick={() => slot.available && setSelectedTimeSlot(slot.id)}
                            disabled={!slot.available}
                            className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                              selectedTimeSlot === slot.id
                                ? 'bg-electric text-white'
                                : slot.available
                                ? 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-navy mb-6 flex items-center">
                      <Users className="w-5 h-5 mr-3 text-electric" />
                      Your Information
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company *
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Job Title *
                          </label>
                          <input
                            type="text"
                            name="role"
                            value={formData.role}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company Size *
                        </label>
                        <select
                          name="companySize"
                          value={formData.companySize}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                          required
                        >
                          <option value="">Select company size</option>
                          {companySizes.map((size) => (
                            <option key={size} value={size}>{size}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Primary Use Case *
                        </label>
                        <select
                          name="useCase"
                          value={formData.useCase}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                          required
                        >
                          <option value="">What are you most interested in?</option>
                          {useCases.map((useCase) => (
                            <option key={useCase} value={useCase}>{useCase}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number (Optional)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-electric focus:border-transparent"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={!selectedTimeSlot}
                        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                          selectedTimeSlot
                            ? 'bg-electric text-white hover:bg-electric/90 shadow-lg hover:shadow-xl'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {selectedTimeSlot ? 'Book Demo' : 'Select Time First'}
                      </button>

                      <p className="text-xs text-gray-500 text-center">
                        By booking a demo, you agree to our Privacy Policy and Terms of Service
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-6">
What Others Say About Chatriox Demos
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-navy">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.title}</div>
                    <div className="text-sm font-medium text-electric">{testimonial.company}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Alternative Contact Methods */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-6">
                Other Ways to Connect
              </h2>
              <p className="text-lg text-gray-600">
                Prefer a different way to get in touch? We're here to help.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-electric/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-electric" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">Call Us</h3>
                <p className="text-gray-600 mb-4">Speak directly with our team</p>
                <p className="font-semibold text-electric">+1 (555) 123-4567</p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-mint/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-mint" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">Live Chat</h3>
                <p className="text-gray-600 mb-4">Get instant answers to your questions</p>
                <button className="text-mint font-semibold hover:underline">
                  Start Chat
                </button>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Video className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">Self-Service Demo</h3>
                <p className="text-gray-600 mb-4">Explore the platform on your own</p>
                <button className="text-purple-600 font-semibold hover:underline">
                  Try Demo Account
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Demo;
