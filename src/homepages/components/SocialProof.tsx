import React, { useState, useEffect, useRef } from 'react';
import { 
  Mail, 
  Users, 
  TrendingUp, 
  Globe,
  CheckCircle,
  Zap,
  Shield,
  Clock
} from 'lucide-react';

const SocialProof = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    campaigns: 0,
    deliverability: 0,
    businesses: 0,
    countries: 0
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    {
      icon: Mail,
      value: 50000,
      suffix: "K+",
      label: "Campaigns/Month",
      description: "Successfully delivered campaigns",
      color: "text-electric",
      bgColor: "bg-electric/10"
    },
    {
      icon: TrendingUp,
      value: 99.2,
      suffix: "%",
      label: "Deliverability Rate",
      description: "Industry-leading inbox placement",
      color: "text-mint",
      bgColor: "bg-mint/10"
    },
    {
      icon: Users,
      value: 100000,
      suffix: "+",
      label: "Businesses Worldwide",
      description: "Trust Chatriox for their outreach",
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      icon: Globe,
      value: 150,
      suffix: "+",
      label: "Countries Served",
      description: "Global reach and compliance",
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const achievements = [
    {
      icon: CheckCircle,
      title: "SOC 2 Type II Certified",
      description: "Enterprise-grade security standards"
    },
    {
      icon: Shield,
      title: "GDPR Compliant",
      description: "Full data protection compliance"
    },
    {
      icon: Zap,
      title: "99.9% Uptime",
      description: "Reliable service you can count on"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Expert help when you need it"
    }
  ];

  // Intersection Observer for animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Animated counters
  useEffect(() => {
    if (!isVisible) return;

    const animateCounter = (target: number, key: keyof typeof counters, duration: number) => {
      const start = performance.now();
      const animate = (currentTime: number) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = target * easeOutQuart;

        setCounters(prev => ({
          ...prev,
          [key]: key === 'deliverability' ? 
            Math.min(currentValue, target) : 
            Math.floor(currentValue)
        }));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    };

    // Staggered animation for each counter
    setTimeout(() => animateCounter(50, 'campaigns', 2000), 0);
    setTimeout(() => animateCounter(99.2, 'deliverability', 2500), 300);
    setTimeout(() => animateCounter(100, 'businesses', 2200), 600);
    setTimeout(() => animateCounter(150, 'countries', 1800), 900);
  }, [isVisible]);

  const formatNumber = (value: number, stat: typeof stats[0]) => {
    if (stat.label === "Deliverability Rate") {
      return value.toFixed(1);
    }
    if (stat.label === "Businesses Worldwide") {
      return Math.floor(value / 1000);
    }
    return Math.floor(value);
  };

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Trusted by 10,000+ Founders and CEOs
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            From startups to established enterprises, business leaders rely on Chatriox 
            to automate outreach, grow their pipeline, and increase revenue — without 
            adding extra staff.
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const counterKey = ['campaigns', 'deliverability', 'businesses', 'countries'][index] as keyof typeof counters;
            
            return (
              <div
                key={stat.label}
                className="text-center group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover border border-gray-100">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${stat.bgColor} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                  </div>

                  {/* Counter */}
                  <div className="space-y-2 mb-4">
                    <div className={`text-4xl lg:text-5xl font-bold ${stat.color}`}>
                      {formatNumber(counters[counterKey], stat)}
                      <span className="text-2xl">{stat.suffix}</span>
                    </div>
                    <div className="text-lg font-semibold text-navy">
                      {stat.label}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.description}
                    </div>
                  </div>

                  {/* Progress bar for visual effect */}
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div 
                      className={`h-1 rounded-full ${stat.color.replace('text-', 'bg-')} transition-all duration-2000 ease-out`}
                      style={{ 
                        width: isVisible ? '100%' : '0%',
                        transitionDelay: `${index * 0.3}s`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievements & Certifications */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-navy mb-4">
              Enterprise-Grade Security & Reliability
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your data and campaigns are protected by industry-leading security measures 
              and backed by our commitment to reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div
                  key={achievement.title}
                  className="text-center space-y-4"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto shadow-md">
                    <IconComponent className="w-6 h-6 text-electric" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-navy mb-4">
              Ready to Join These Success Stories?
            </h3>
            <p className="text-gray-600 mb-8">
              Start your free trial today and see why 100,000+ businesses trust Chatriox 
              for their marketing outreach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#get-started" className="btn-primary text-lg px-8 py-4">
                Start Free Trial
              </a>
              <a href="#demo" className="btn-secondary text-lg px-8 py-4">
                See Live Demo
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              14-day free trial • No credit card required • Setup in minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
