import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  // Sample testimonials - in production these would come from CMS
  const testimonials = [
    {
      id: 1,
      quote: "Chatriox increased our email open rates by 65% and helped us generate $2M in additional revenue within the first quarter.",
      name: "Sarah Chen",
      title: "VP of Marketing",
      company: "TechFlow Solutions",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "email"
    },
    {
      id: 2,
      quote: "The WhatsApp bulk sender is a game-changer. We reach customers instantly with 95% open rates and significantly better engagement.",
      name: "Marcus Rodriguez",
      title: "Growth Manager",
      company: "RetailBoost",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "whatsapp"
    },
    {
      id: 3,
      quote: "The lead scraper found us 10,000+ qualified prospects in our target market. Our sales team couldn't be happier with the quality.",
      name: "Emily Watson",
      title: "Sales Director",
      company: "CloudVenture",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "leads"
    },
    {
      id: 4,
      quote: "AI template builder saves us 20+ hours per week. The content quality is exceptional and conversion rates have doubled.",
      name: "David Park",
      title: "Marketing Director",
      company: "InnovateCorp",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "ai"
    },
    {
      id: 5,
      quote: "Email verification cleaned our list and improved deliverability from 67% to 99.2%. ROI was immediate and substantial.",
      name: "Lisa Thompson",
      title: "Digital Marketing Manager",
      company: "GrowthHackers",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "email"
    },
    {
      id: 6,
      quote: "The analytics dashboard gives us insights we never had before. We can now predict campaign success with 90% accuracy.",
      name: "James Mitchell",
      title: "Head of Growth",
      company: "DataDriven",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "analytics"
    },
    {
      id: 7,
      quote: "Switched from three different tools to Chatriox. Saved $15K annually while increasing our outreach effectiveness by 3x.",
      name: "Anna Kowalski",
      title: "CMO",
      company: "ScaleUp Ventures",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "email"
    },
    {
      id: 8,
      quote: "Customer support is outstanding. They helped us optimize our campaigns and achieved 40% better results in just 2 weeks.",
      name: "Robert Kim",
      title: "Marketing Manager",
      company: "NextGen Solutions",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "support"
    },
    {
      id: 9,
      quote: "The platform is intuitive and powerful. Our team was productive from day one, and setup took less than an hour.",
      name: "Michelle Davis",
      title: "Operations Director",
      company: "FastTrack Inc",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "usability"
    },
    {
      id: 10,
      quote: "Best investment we've made in marketing technology. Chatriox pays for itself within the first month, every month.",
      name: "Thomas Anderson",
      title: "CEO",
      company: "Matrix Enterprises",
      image: "/api/placeholder/80/80",
      logo: "/api/placeholder/120/40",
      rating: 5,
      useCase: "roi"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Reviews' },
    { id: 'email', label: 'Email Marketing' },
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'leads', label: 'Lead Generation' },
    { id: 'ai', label: 'AI Templates' }
  ];

  const filteredTestimonials = activeFilter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.useCase === activeFilter);

  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(filteredTestimonials.length / itemsPerSlide);

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides, isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-mint/10 text-mint-700 rounded-full text-sm font-medium mb-6">
            <Quote className="w-4 h-4 mr-2" />
            Customer Success Stories
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Trusted by <span className="gradient-text">100,000+</span> Businesses
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            See how companies like yours are transforming their marketing with Chatriox
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-xl p-1 shadow-lg">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setCurrentSlide(0);
                }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-electric text-white shadow-md'
                    : 'text-gray-600 hover:text-electric'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTestimonials
                      .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                      .map((testimonial) => (
                        <div
                          key={testimonial.id}
                          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover"
                        >
                          {/* Rating Stars */}
                          <div className="flex items-center mb-6">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                            ))}
                          </div>

                          {/* Quote */}
                          <blockquote className="text-gray-700 leading-relaxed mb-6">
                            "{testimonial.quote}"
                          </blockquote>

                          {/* Author Info */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <img
                                src={testimonial.image}
                                alt={testimonial.name}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div>
                                <div className="font-semibold text-navy">{testimonial.name}</div>
                                <div className="text-sm text-gray-500">{testimonial.title}</div>
                                <div className="text-sm font-medium text-electric">{testimonial.company}</div>
                              </div>
                            </div>
                            
                            {/* Company Logo */}
                            <div className="opacity-60">
                              <img
                                src={testimonial.logo}
                                alt={`${testimonial.company} logo`}
                                className="h-8 object-contain"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-electric transition-colors duration-200"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-electric transition-colors duration-200"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-12 space-x-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === currentSlide ? 'bg-electric' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-navy">4.9/5</div>
            <div className="text-sm text-gray-600">Average Rating</div>
            <div className="flex justify-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-navy">100K+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-navy">99.2%</div>
            <div className="text-sm text-gray-600">Customer Satisfaction</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-navy">24/7</div>
            <div className="text-sm text-gray-600">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
