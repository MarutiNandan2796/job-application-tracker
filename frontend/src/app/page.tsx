'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import Link from 'next/link';
import { 
  Briefcase, 
  TrendingUp, 
  Shield, 
  Zap,
  ArrowRight,
  CheckCircle,
  Users,
  Target,
  Award,
  Star,
  Quote
} from 'lucide-react';

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

// Floating Particles Background Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-blue-200 opacity-20 animate-float"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Features Section Component
const FeaturesSection = ({ features }: { features: any[] }) => {
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation(0.1);

  return (
    <section ref={featuresRef as any} className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-32 left-1/2 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${featuresVisible ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to <span className="text-primary-600">Succeed</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features designed to streamline your job search and help you land your dream job.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200/50 hover:border-primary-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer overflow-hidden ${
                featuresVisible ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Icon container with animated background */}
              <div className="relative mb-6">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-sm`}></div>
                <div className="relative w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-white group-hover:to-gray-100 rounded-2xl flex items-center justify-center transition-all duration-500">
                  {feature.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-700 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Hover effect overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Interactive Demo Section Component
const InteractiveDemoSection = () => {
  const { ref: demoRef, isVisible: demoVisible } = useScrollAnimation(0.1);
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { name: 'Dashboard', icon: <TrendingUp className="w-5 h-5" /> },
    { name: 'Applications', icon: <Briefcase className="w-5 h-5" /> },
    { name: 'Analytics', icon: <Target className="w-5 h-5" /> },
  ];

  return (
    <section ref={demoRef as any} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${demoVisible ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            See It In <span className="text-primary-600">Action</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the power of JobTracker with our interactive preview
          </p>
        </div>

        <div className={`bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transition-all duration-1000 delay-300 ${demoVisible ? 'animate-fadeInUp' : 'opacity-0 translate-y-10'}`}>
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 bg-gray-50">
            <div className="flex">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`flex-1 flex items-center justify-center px-6 py-4 text-sm font-medium transition-all duration-300 ${
                    activeTab === index
                      ? 'text-primary-600 border-b-2 border-primary-600 bg-white'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon}
                  <span className="ml-2">{tab.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8 h-96 relative overflow-hidden">
            {activeTab === 0 && (
              <div className="animate-fadeInUp">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold text-blue-700 mb-2">24</h3>
                    <p className="text-blue-600">Applications Sent</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold text-green-700 mb-2">8</h3>
                    <p className="text-green-600">Interviews Scheduled</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                    <h3 className="text-2xl font-bold text-purple-700 mb-2">3</h3>
                    <p className="text-purple-600">Offers Received</p>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 1 && (
              <div className="animate-fadeInUp space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-900">Senior Frontend Developer</h4>
                      <p className="text-gray-600">TechCorp Inc.</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Applied</span>
                  </div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-900">React Developer</h4>
                      <p className="text-gray-600">StartupXYZ</p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Interview</span>
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-900">Full Stack Engineer</h4>
                      <p className="text-gray-600">BigTech Co.</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Offer</span>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 2 && (
              <div className="animate-fadeInUp">
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"></div>
                      <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary-600">89%</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Success Rate</h3>
                    <p className="text-gray-600">Your application conversion rate</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Briefcase className="w-8 h-8 text-primary-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "Application Tracking",
      description: "Keep track of all your job applications in one centralized location with status updates.",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "Progress Analytics",
      description: "Visualize your job search progress with detailed analytics and conversion rates.",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "Secure & Private",
      description: "Your data is encrypted and secure. Each user has their own private dashboard.",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary-600 group-hover:scale-110 transition-transform duration-300" />,
      title: "Smart Reminders",
      description: "Never miss follow-ups or interviews with intelligent reminder notifications.",
      color: "from-yellow-400 to-yellow-600"
    }
  ];

  const stats = [
    { label: "Active Users", value: 15000, suffix: "+" },
    { label: "Applications Tracked", value: 250000, suffix: "+" },
    { label: "Jobs Landed", value: 8500, suffix: "+" },
    { label: "Success Rate", value: 89, suffix: "%" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b5c4?w=64&h=64&fit=crop&crop=face&auto=format",
      quote: "JobTracker helped me organize my job search perfectly. I landed my dream job at Google within 3 months!"
    },
    {
      name: "Michael Chen",
      role: "Product Manager at Microsoft",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
      quote: "The analytics feature gave me insights I never had before. It completely changed how I approach job applications."
    },
    {
      name: "Emily Davis",
      role: "UX Designer at Apple",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face&auto=format",
      quote: "Simple, intuitive, and incredibly effective. This tool is a game-changer for job seekers."
    }
  ];

  const benefits = [
    "Track applications across multiple companies",
    "Monitor interview schedules and follow-ups",
    "Upload and organize resumes and cover letters",
    "Get insights into your job search performance",
    "Set reminders for important deadlines",
    "Export your data anytime"
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <>
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
        @keyframes ripple {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
        @keyframes slideInUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-float { animation: float 15s ease-in-out infinite; }
        .animate-ripple { animation: ripple 0.6s linear; }
        .animate-slideInUp { animation: slideInUp 0.6s ease-out; }
        .animate-slideInLeft { animation: slideInLeft 0.6s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.6s ease-out; }
        .btn-ripple { position: relative; overflow: hidden; }
        .btn-ripple::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        .btn-ripple:active::before {
          width: 300px;
          height: 300px;
        }
        html { scroll-behavior: smooth; }
      `}</style>
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-x-hidden">
        <FloatingParticles />
      
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className={`flex items-center transition-all duration-700 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
              <div className="relative">
                <Briefcase className="h-8 w-8 text-primary-600 hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900 hover:text-primary-600 transition-colors duration-300">JobTracker</span>
            </div>
            <div className={`flex items-center space-x-4 transition-all duration-700 delay-300 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
              <Link
                href="/auth/login"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-gray-100"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 btn-ripple shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className={`transition-all duration-1000 ${isVisible ? 'animate-slideInUp' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Track Your{' '}
              <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">
                Job Applications
              </span>
              <br />
              <span className="text-4xl md:text-6xl">Like a Pro</span>
            </h1>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'animate-slideInUp' : 'opacity-0 translate-y-10'}`}>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Stay organized throughout your job search journey. Track applications, 
              monitor progress, and never miss important follow-ups with our comprehensive 
              job application tracker.
            </p>
          </div>
          <div className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 delay-500 ${isVisible ? 'animate-slideInUp' : 'opacity-0 translate-y-10'}`}>
            <Link
              href="/auth/register"
              className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-10 py-4 rounded-xl text-lg font-medium transition-all duration-300 inline-flex items-center justify-center btn-ripple shadow-2xl hover:shadow-primary-500/25 transform hover:-translate-y-1 group"
            >
              Start Tracking Jobs
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/auth/login"
              className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-10 py-4 rounded-xl text-lg font-medium transition-all duration-300 inline-flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Sign In
            </Link>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-600 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-indigo-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection features={features} />

      {/* Interactive Demo Section */}
      <InteractiveDemoSection />

      {/* Benefits Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Why Choose <span className="text-primary-600">JobTracker</span>?
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Our platform is designed by job seekers, for job seekers. We understand 
                  the challenges of managing multiple applications and provide the tools 
                  you need to stay organized and focused.
                </p>
              </div>
              
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start group hover:translate-x-2 transition-transform duration-300"
                  >
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <span className="text-gray-700 text-lg group-hover:text-gray-900 transition-colors duration-300">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="pt-6">
                <Link
                  href="/auth/register"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 btn-ripple group"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
            
            <div className="relative">
              {/* Background decorations */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-200 to-indigo-200 rounded-3xl blur-lg opacity-30 animate-pulse"></div>
              
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100 hover:shadow-3xl transition-shadow duration-500">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer group">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="font-semibold text-gray-900 text-lg">Google - Software Engineer</p>
                        <p className="text-gray-600">Applied 2 days ago</p>
                      </div>
                    </div>
                    <span className="px-4 py-2 bg-blue-200 text-blue-800 rounded-full font-medium group-hover:bg-blue-300 transition-colors duration-300">
                      Applied
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer group">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="font-semibold text-gray-900 text-lg">Microsoft - Product Manager</p>
                        <p className="text-gray-600">Interview scheduled</p>
                      </div>
                    </div>
                    <span className="px-4 py-2 bg-yellow-200 text-yellow-800 rounded-full font-medium group-hover:bg-yellow-300 transition-colors duration-300">
                      Interview
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer group">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="font-semibold text-gray-900 text-lg">Apple - iOS Developer</p>
                        <p className="text-gray-600">Offer received! 🎉</p>
                      </div>
                    </div>
                    <span className="px-4 py-2 bg-green-200 text-green-800 rounded-full font-medium group-hover:bg-green-300 transition-colors duration-300">
                      Offer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our <span className="text-primary-600">Users Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Hear from successful job seekers who landed their dream jobs using JobTracker.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <Quote className="w-12 h-12 text-primary-600" />
                </div>
                
                {/* Stars */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4 ring-4 ring-primary-100 group-hover:ring-primary-200 transition-all duration-300"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors duration-300">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-primary-100/0 group-hover:from-primary-50/50 group-hover:to-primary-100/50 transition-all duration-500 pointer-events-none rounded-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Take Control of Your <span className="text-yellow-300">Job Search</span>?
          </h2>
          <p className="text-xl text-primary-100 mb-10 leading-relaxed">
            Join thousands of job seekers who are already using JobTracker to land their dream jobs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/auth/register"
              className="bg-white text-primary-600 hover:bg-gray-100 px-10 py-4 rounded-xl text-lg font-semibold transition-all duration-300 inline-flex items-center justify-center btn-ripple shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 group"
            >
              Get Started for Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/auth/login"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-10 py-4 rounded-xl text-lg font-semibold transition-all duration-300 inline-flex items-center justify-center transform hover:-translate-y-1"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center">
            <div className="flex items-center mb-6 group hover:scale-105 transition-transform duration-300">
              <div className="relative">
                <Briefcase className="h-8 w-8 text-primary-400 group-hover:text-primary-300 transition-colors duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <span className="ml-3 text-2xl font-bold group-hover:text-primary-300 transition-colors duration-300">JobTracker</span>
            </div>
            
            <div className="flex space-x-8 mb-8">
              <Link href="/auth/login" className="text-gray-400 hover:text-white transition-colors duration-300">Sign In</Link>
              <Link href="/auth/register" className="text-gray-400 hover:text-white transition-colors duration-300">Get Started</Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Privacy</Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Terms</Link>
            </div>
            
            <div className="text-center text-gray-400">
              <p>&copy; 2024 JobTracker. All rights reserved. Made with ❤️ for job seekers.</p>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}