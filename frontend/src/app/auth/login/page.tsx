'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { 
  Briefcase, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Github,
  Chrome,
  Sparkles,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
  Star,
  Heart,
  Loader2,
  Rocket,
  Target,
  BarChart3
} from 'lucide-react';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  const { login, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log('Auth state changed:', { user: !!user, loading });
    if (!loading && user) {
      console.log('User authenticated, redirecting to dashboard...');
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Basic form validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    console.log('Form data before submission:', formData);

    try {
      await login(formData.email, formData.password);
      // Don't manually redirect - let the useEffect handle it
      console.log('Login successful, waiting for redirect...');
    } catch (error: any) {
      console.error('Login submission error:', error);
      
      let errorMessage = 'Login failed. Please try again.';
      
      if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error?.response?.status === 401) {
        errorMessage = 'Invalid email or password. Please check your credentials.';
      } else if (error?.response?.status === 404) {
        errorMessage = 'Account not found. Please register first.';
      } else if (error?.response?.status === 400) {
        errorMessage = 'Invalid login credentials. Please try again.';
      } else if (error?.response?.status >= 500) {
        errorMessage = 'Server error. Please try again later.';
      } else if (!navigator.onLine) {
        errorMessage = 'No internet connection. Please check your network.';
      } else if (error?.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      setIsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-32 left-40 w-72 h-72 bg-pink-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-md w-full space-y-8 relative z-10">
          {/* Logo and Header */}
          <div className="text-center">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center shadow-2xl mb-6 transform hover:scale-110 transition-all duration-300">
              <Briefcase className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
              Welcome back! 👋
            </h2>
            <p className="text-xl text-gray-600 mb-2">
              Sign in to continue your job search journey
            </p>
            <div className="flex items-center justify-center space-x-1 text-sm text-gray-500">
              <span>New to JobTracker?</span>
              <Link
                href="/auth/register"
                className="font-semibold text-primary-600 hover:text-primary-700 transition-colors relative group"
              >
                Create account
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
                <ArrowRight className="inline h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-6 py-4 border border-gray-300 rounded-2xl shadow-sm bg-white text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:shadow-lg hover:scale-105 group">
              <Chrome className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Continue with Google</span>
            </button>
            <button className="w-full flex items-center justify-center px-6 py-4 border border-gray-300 rounded-2xl shadow-sm bg-white text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:shadow-lg hover:scale-105 group">
              <Github className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Continue with GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-500 font-medium">
                Or continue with email
              </span>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-bold">!</span>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 bg-white/50 backdrop-blur-sm text-lg"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-14 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 bg-white/50 backdrop-blur-sm text-lg"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded-lg"
                />
                <label htmlFor="remember-me" className="ml-3 block text-sm font-medium text-gray-700">
                  Remember me
                </label>
              </div>

              <Link
                href="/auth/forgot-password"
                className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors relative group"
              >
                Forgot password?
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center items-center py-5 px-6 border border-transparent text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-2xl hover:scale-105 transform shadow-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-6 w-6 mr-3 animate-spin" />
                  Signing you in...
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center group cursor-pointer">
                <Shield className="h-5 w-5 mr-2 text-green-500 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-green-600">256-bit SSL</span>
              </div>
              <div className="flex items-center group cursor-pointer">
                <CheckCircle2 className="h-5 w-5 mr-2 text-blue-500 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-blue-600">GDPR Compliant</span>
              </div>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              <span className="ml-2">Back to home</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Features Showcase */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-indigo-800/90"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 py-16 text-white">
          <div className="max-w-lg">
            <div className="mb-8">
              <div className="inline-flex items-center px-6 py-3 bg-white/10 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm border border-white/20">
                <Sparkles className="h-5 w-5 mr-2 animate-pulse" />
                <span>AI-Powered Job Tracking</span>
              </div>
              <h1 className="text-6xl font-bold mb-8 leading-tight">
                Supercharge Your
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent block">
                  Job Search 🚀
                </span>
              </h1>
              <p className="text-2xl text-blue-100 mb-10 leading-relaxed">
                Track applications, schedule interviews, and land your dream job with our intelligent platform.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center group cursor-pointer">
                <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform backdrop-blur-sm border border-green-400/20">
                  <TrendingUp className="h-6 w-6 text-green-400" />
                </div>
                <span className="text-blue-100 text-lg group-hover:text-white transition-colors">Track application progress with visual analytics</span>
              </div>
              <div className="flex items-center group cursor-pointer">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform backdrop-blur-sm border border-blue-400/20">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
                <span className="text-blue-100 text-lg group-hover:text-white transition-colors">Manage interview schedules and contacts</span>
              </div>
              <div className="flex items-center group cursor-pointer">
                <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform backdrop-blur-sm border border-purple-400/20">
                  <Award className="h-6 w-6 text-purple-400" />
                </div>
                <span className="text-blue-100 text-lg group-hover:text-white transition-colors">Get insights to improve your success rate</span>
              </div>
              <div className="flex items-center group cursor-pointer">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform backdrop-blur-sm border border-yellow-400/20">
                  <Zap className="h-6 w-6 text-yellow-400" />
                </div>
                <span className="text-blue-100 text-lg group-hover:text-white transition-colors">Smart reminders and automated follow-ups</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mb-12">
              <div className="text-center group cursor-pointer">
                <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">10K+</div>
                <div className="text-blue-200 group-hover:text-white transition-colors">Active Users</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">85%</div>
                <div className="text-blue-200 group-hover:text-white transition-colors">Success Rate</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">50K+</div>
                <div className="text-blue-200 group-hover:text-white transition-colors">Jobs Tracked</div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group cursor-pointer">
              <div className="flex items-center mb-6">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform" style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>
              </div>
              <p className="text-blue-100 mb-6 italic text-lg leading-relaxed group-hover:text-white transition-colors">
                "JobTracker helped me organize my applications and land my dream job at Google. The analytics feature is amazing!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold">SJ</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Sarah Johnson</div>
                  <div className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">Software Engineer at Google</div>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-10 flex items-center text-blue-200 group cursor-pointer">
              <Heart className="h-5 w-5 mr-3 text-red-400 group-hover:scale-125 transition-transform animate-pulse" />
              <span className="text-lg group-hover:text-white transition-colors">Join thousands of successful job seekers</span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 bg-yellow-400/10 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute top-1/2 right-10 w-16 h-16 bg-blue-400/10 rounded-full blur-md animate-ping"></div>
        <div className="absolute top-32 right-1/4 w-20 h-20 bg-purple-400/10 rounded-full blur-lg animate-pulse animation-delay-2000"></div>
        
        {/* Decorative icons */}
        <div className="absolute top-1/4 right-1/3 text-white/10 animate-float">
          <Rocket className="h-16 w-16" />
        </div>
        <div className="absolute bottom-1/4 right-20 text-white/10 animate-float animation-delay-2000">
          <Target className="h-12 w-12" />
        </div>
        <div className="absolute top-3/4 right-1/2 text-white/10 animate-float animation-delay-4000">
          <BarChart3 className="h-14 w-14" />
        </div>
      </div>
    </div>
  );
}