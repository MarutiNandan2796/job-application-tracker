'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  Briefcase, 
  Plus, 
  TrendingUp, 
  Calendar, 
  FileText, 
  Clock,
  Filter,
  Search,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Download,
  Star,
  MapPin,
  DollarSign,
  Building,
  User,
  Bell,
  Settings,
  LogOut,
  BarChart3,
  PieChart,
  Activity,
  Target,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Users
} from 'lucide-react';

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAddJobModal, setShowAddJobModal] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Mock data for demonstration
  const stats = {
    total: 12,
    applied: 5,
    interview: 3,
    offer: 2,
    rejected: 2
  };

  const recentJobs = [
    {
      id: 1,
      company: 'Google',
      position: 'Senior Software Engineer',
      status: 'interview',
      appliedDate: '2024-10-01',
      salary: '$150K - $200K',
      location: 'Remote',
      priority: 'high'
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Product Manager',
      status: 'applied',
      appliedDate: '2024-09-28',
      salary: '$120K - $160K',
      location: 'Seattle, WA',
      priority: 'medium'
    },
    {
      id: 3,
      company: 'Apple',
      position: 'iOS Developer',
      status: 'offer',
      appliedDate: '2024-09-25',
      salary: '$140K - $180K',
      location: 'Cupertino, CA',
      priority: 'high'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied': return <Clock className="h-4 w-4" />;
      case 'interview': return <Users className="h-4 w-4" />;
      case 'offer': return <CheckCircle2 className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'interview': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'offer': return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome back, <span className="text-primary-600">{user.name}</span>! 👋
              </h1>
              <p className="text-lg text-gray-600">
                Track your job applications and accelerate your career journey
              </p>
            </div>
            <button 
              onClick={() => setShowAddJobModal(true)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Plus className="h-5 w-5" />
              <span>Add Job</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button 
            onClick={() => router.push('/analytics')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transform hover:scale-105 transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-xs text-green-600 mt-1">+3 this week</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/calendar')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transform hover:scale-105 transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Interviews</p>
                <p className="text-3xl font-bold text-gray-900">{stats.interview}</p>
                <p className="text-xs text-blue-600 mt-1">2 upcoming</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/analytics')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transform hover:scale-105 transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Offers</p>
                <p className="text-3xl font-bold text-gray-900">{stats.offer}</p>
                <p className="text-xs text-green-600 mt-1">1 pending</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/analytics')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transform hover:scale-105 transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Success Rate</p>
                <p className="text-3xl font-bold text-gray-900">25%</p>
                <p className="text-xs text-blue-600 mt-1">Above average</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button 
            onClick={() => setShowAddJobModal(true)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Plus className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Add New Job</h3>
                <p className="text-blue-100 text-sm">Track a new application</p>
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/analytics')}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">View Analytics</h3>
                <p className="text-green-100 text-sm">Track your progress</p>
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/calendar')}
            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-lg">Schedule</h3>
                <p className="text-purple-100 text-sm">Manage interviews</p>
              </div>
            </div>
          </button>
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-2xl shadow-lg border p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Applications</h2>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'all' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveFilter('applied')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'applied' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Applied
                </button>
                <button
                  onClick={() => setActiveFilter('interview')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'interview' ? 'bg-yellow-100 text-yellow-700' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Interview
                </button>
                <button
                  onClick={() => setActiveFilter('offer')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'offer' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Offer
                </button>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {recentJobs.map((job) => (
              <div key={job.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200 hover:border-primary-200 group">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                        <Building className="h-6 w-6 text-gray-600 group-hover:text-primary-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{job.position}</h3>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(job.status)}`}>
                            {getStatusIcon(job.status)}
                            <span className="ml-1 capitalize">{job.status}</span>
                          </span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(job.priority)}`}>
                            {job.priority}
                          </span>
                        </div>
                        <p className="text-lg font-medium text-primary-600 mb-2">{job.company}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            {job.salary}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            Applied {new Date(job.appliedDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center space-x-2 mx-auto hover:bg-primary-50 px-4 py-2 rounded-lg transition-colors">
              <span>View All Applications</span>
              <TrendingUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg border p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Application Pipeline</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Applied</span>
                <span className="text-sm font-bold text-gray-900">{stats.applied}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(stats.applied / stats.total) * 100}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Interview</span>
                <span className="text-sm font-bold text-gray-900">{stats.interview}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${(stats.interview / stats.total) * 100}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Offer</span>
                <span className="text-sm font-bold text-gray-900">{stats.offer}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(stats.offer / stats.total) * 100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Tasks</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Interview with Google</p>
                  <p className="text-xs text-gray-600">Tomorrow at 2:00 PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Follow up with Microsoft</p>
                  <p className="text-xs text-gray-600">In 3 days</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Respond to Apple offer</p>
                  <p className="text-xs text-gray-600">Due Friday</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Job Modal Placeholder */}
      {showAddJobModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Add New Job Application</h3>
            <p className="text-gray-600 mb-4">This feature will be implemented in the next update!</p>
            <button 
              onClick={() => setShowAddJobModal(false)}
              className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}