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
  User,
  ArrowRight,
  Github,
  Chrome,
  Sparkles,
  Shield,
  CheckCircle2,
  Loader2,
  Rocket,
  Target,
  BarChart3,
  Award,
  Users,
  TrendingUp,
  Zap,
  Star,
  Heart
} from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [apiError, setApiError] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);

  const { register, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const validatePassword = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (passwordStrength < 3) {
      newErrors.password = 'Password should be stronger (include uppercase, lowercase, numbers)';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    setApiError('');
    
    // Update password strength
    if (name === 'password') {
      setPasswordStrength(validatePassword(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    if (!agreeToTerms) {
      setApiError('Please agree to the Terms of Service and Privacy Policy');
      return;
    }
    
    setIsLoading(true);
    setApiError('');

    try {
      console.log('Attempting registration with:', {
        name: formData.name,
        email: formData.email,
        password: '***'
      });
      
      await register(formData.name.trim(), formData.email.trim().toLowerCase(), formData.password);
      
      // Show success message before redirect
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);
    } catch (error: any) {
      console.error('Registration error:', error);
      
      let errorMessage = 'Registration failed. Please try again.';
      
      if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (error?.response?.status === 400) {
        errorMessage = 'Invalid registration data. Please check your inputs.';
      } else if (error?.response?.status === 409) {
        errorMessage = 'An account with this email already exists.';
      } else if (error?.response?.status >= 500) {
        errorMessage = 'Server error. Please try again later.';
      } else if (!navigator.onLine) {
        errorMessage = 'No internet connection. Please check your network.';
      }
      
      setApiError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Setting up your workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Features Showcase (Same as login but mirrored) */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-purple-600 via-purple-700 to-pink-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 to-pink-800/90"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 py-16 text-white">
          <div className="max-w-lg">
            <div className="mb-8">
              <div className="inline-flex items-center px-6 py-3 bg-white/10 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm border border-white/20">
                <Rocket className="h-5 w-5 mr-2 animate-pulse" />
                <span>Start Your Success Journey</span>
              </div>
              <h1 className="text-6xl font-bold mb-8 leading-tight">
                Join the Future of
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent block">
                  Job Hunting 🎯
                </span>
              </h1>
              <p className="text-2xl text-purple-100 mb-10 leading-relaxed">
                Create your account and start tracking your dream job applications today.
              </p>
            </div>

            {/* Success Stories */}
            <div className="space-y-6 mb-12">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 group cursor-pointer hover:bg-white/15 transition-all">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">MK</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">Michael Kim</div>
                    <div className="text-purple-200 text-sm">Product Manager at Microsoft</div>
                  </div>
                </div>
                <p className="text-purple-100 italic">"Landed 3 offers in 2 months using JobTracker!"</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 group cursor-pointer hover:bg-white/15 transition-all">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">AL</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">Anna Lopez</div>
                    <div className="text-purple-200 text-sm">Software Engineer at Apple</div>
                  </div>
                </div>
                <p className="text-purple-100 italic">"The analytics helped me optimize my strategy!"</p>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-4 mb-12">
              <div className="flex items-center text-purple-100">
                <CheckCircle2 className="h-5 w-5 mr-3 text-green-400" />
                <span>Free forever with premium features</span>
              </div>
              <div className="flex items-center text-purple-100">
                <CheckCircle2 className="h-5 w-5 mr-3 text-green-400" />
                <span>Advanced analytics and insights</span>
              </div>
              <div className="flex items-center text-purple-100">
                <CheckCircle2 className="h-5 w-5 mr-3 text-green-400" />
                <span>AI-powered job matching</span>
              </div>
              <div className="flex items-center text-purple-100">
                <CheckCircle2 className="h-5 w-5 mr-3 text-green-400" />
                <span>Interview preparation tools</span>
              </div>
            </div>

            {/* Bottom Message */}
            <div className="flex items-center text-purple-200 group cursor-pointer">
              <Heart className="h-5 w-5 mr-3 text-red-400 group-hover:scale-125 transition-transform animate-pulse" />
              <span className="text-lg group-hover:text-white transition-colors">Trusted by 10,000+ job seekers worldwide</span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 left-32 w-24 h-24 bg-yellow-400/10 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-blue-400/10 rounded-full blur-md animate-ping"></div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-20 right-20 w-72 h-72 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 left-20 w-72 h-72 bg-primary-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-32 right-40 w-72 h-72 bg-pink-200/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-md w-full space-y-8 relative z-10">
          {/* Logo and Header */}
          <div className="text-center">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl mb-6 transform hover:scale-110 transition-all duration-300">
              <Briefcase className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
              Start Your Journey! 🚀
            </h2>
            <p className="text-xl text-gray-600 mb-2">
              Join thousands of successful job seekers
            </p>
            <div className="flex items-center justify-center space-x-1 text-sm text-gray-500">
              <span>Already have an account?</span>
              <Link
                href="/auth/login"
                className="font-semibold text-purple-600 hover:text-purple-700 transition-colors relative group"
              >
                Sign in
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full"></span>
                <ArrowRight className="inline h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Social Register Buttons */}
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-6 py-4 border border-gray-300 rounded-2xl shadow-sm bg-white text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:shadow-lg hover:scale-105 group">
              <Chrome className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Sign up with Google</span>
            </button>
            <button className="w-full flex items-center justify-center px-6 py-4 border border-gray-300 rounded-2xl shadow-sm bg-white text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:shadow-lg hover:scale-105 group">
              <Github className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Sign up with GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-500 font-medium">
                Or sign up with email
              </span>
            </div>
          </div>

          {/* API Error Display */}
          {apiError && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-bold">!</span>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">{apiError}</p>
                </div>
              </div>
            </div>
          )}

          {/* Register Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className={`h-5 w-5 transition-colors ${errors.name ? 'text-red-400' : 'text-gray-400 group-focus-within:text-purple-500'}`} />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-4 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-200 bg-white/50 backdrop-blur-sm text-lg ${
                      errors.name 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-purple-500 focus:border-transparent hover:border-gray-400'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <span className="text-red-400">⚠</span>
                    </div>
                  )}
                </div>
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <span className="mr-1">⚠</span>
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className={`h-5 w-5 transition-colors ${errors.email ? 'text-red-400' : 'text-gray-400 group-focus-within:text-purple-500'}`} />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-4 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-200 bg-white/50 backdrop-blur-sm text-lg ${
                      errors.email 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-purple-500 focus:border-transparent hover:border-gray-400'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <span className="text-red-400">⚠</span>
                    </div>
                  )}
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <span className="mr-1">⚠</span>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className={`h-5 w-5 transition-colors ${errors.password ? 'text-red-400' : 'text-gray-400 group-focus-within:text-purple-500'}`} />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-14 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-200 bg-white/50 backdrop-blur-sm text-lg ${
                      errors.password 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-purple-500 focus:border-transparent hover:border-gray-400'
                    }`}
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                
                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex space-x-1 mb-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-2 flex-1 rounded-full transition-colors ${
                            level <= passwordStrength
                              ? passwordStrength < 3
                                ? 'bg-red-400'
                                : passwordStrength < 4
                                ? 'bg-yellow-400'
                                : 'bg-green-400'
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-xs ${
                      passwordStrength < 3 ? 'text-red-600' : passwordStrength < 4 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      Password strength: {
                        passwordStrength < 2 ? 'Weak' : 
                        passwordStrength < 3 ? 'Fair' : 
                        passwordStrength < 4 ? 'Good' : 
                        passwordStrength < 5 ? 'Strong' : 'Very Strong'
                      }
                    </p>
                  </div>
                )}
                
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <span className="mr-1">⚠</span>
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className={`h-5 w-5 transition-colors ${errors.confirmPassword ? 'text-red-400' : 'text-gray-400 group-focus-within:text-purple-500'}`} />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`block w-full pl-12 pr-14 py-4 border rounded-2xl focus:outline-none focus:ring-2 transition-all duration-200 bg-white/50 backdrop-blur-sm text-lg ${
                      errors.confirmPassword 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-purple-500 focus:border-transparent hover:border-gray-400'
                    }`}
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                  {errors.confirmPassword && (
                    <div className="absolute inset-y-0 right-14 pr-4 flex items-center pointer-events-none">
                      <span className="text-red-400">⚠</span>
                    </div>
                  )}
                </div>
                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <span className="mr-1">⚠</span>
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="agree-terms"
                name="agree-terms"
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded-lg"
              />
              <label htmlFor="agree-terms" className="ml-3 block text-sm text-gray-700">
                I agree to the{' '}
                <Link href="/terms" className="text-purple-600 hover:text-purple-700 font-medium">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-purple-600 hover:text-purple-700 font-medium">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading || !agreeToTerms}
              className={`group relative w-full flex justify-center items-center py-5 px-6 border border-transparent text-lg font-bold rounded-2xl text-white transition-all duration-200 shadow-lg ${
                isLoading || !agreeToTerms
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:shadow-2xl hover:scale-105 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-6 w-6 mr-3 animate-spin" />
                  Creating your account...
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            
            {/* Terms of Service reminder */}
            {!agreeToTerms && (
              <p className="text-center text-sm text-red-600 mt-2">
                Please agree to the Terms of Service to continue
              </p>
            )}
          </form>

          {/* Trust Indicators */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center group cursor-pointer">
                <Shield className="h-5 w-5 mr-2 text-green-500 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-green-600">100% Secure</span>
              </div>
              <div className="flex items-center group cursor-pointer">
                <CheckCircle2 className="h-5 w-5 mr-2 text-blue-500 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-blue-600">Free Forever</span>
              </div>
            </div>
          </div>

          {/* Debug Section (Development Only) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <h3 className="text-sm font-semibold text-yellow-800 mb-2">Debug Tools</h3>
              <div className="flex space-x-2">
                <Link
                  href="/test-api"
                  className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-800 px-3 py-1 rounded-lg transition-colors"
                >
                  Test API
                </Link>
                <button
                  onClick={() => {
                    setFormData({
                      name: 'Test User',
                      email: `test${Date.now()}@example.com`,
                      password: 'TestPass123!',
                      confirmPassword: 'TestPass123!'
                    });
                    setAgreeToTerms(true);
                  }}
                  className="text-xs bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1 rounded-lg transition-colors"
                >
                  Fill Test Data
                </button>
              </div>
            </div>
          )}

          {/* Back to Home */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              <span className="ml-2">Back to home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}