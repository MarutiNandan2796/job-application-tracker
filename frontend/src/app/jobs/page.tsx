'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Calendar,
  MapPin,
  DollarSign,
  Building,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Star,
  Download,
  Upload,
  FileText,
  Briefcase,
  ArrowLeft
} from 'lucide-react';

export default function JobsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedJobs, setSelectedJobs] = useState<number[]>([]);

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
          <p className="text-lg font-medium text-gray-700">Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Mock job data
  const jobs = [
    {
      id: 1,
      company: 'Google',
      position: 'Senior Software Engineer',
      status: 'interview',
      appliedDate: '2024-10-01',
      salary: '$150K - $200K',
      location: 'Remote',
      priority: 'high',
      notes: 'Technical interview scheduled for next week',
      contactPerson: 'John Smith',
      jobUrl: 'https://careers.google.com/jobs/123',
      resumeVersion: 'Google_Resume_v2.pdf'
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Product Manager',
      status: 'applied',
      appliedDate: '2024-09-28',
      salary: '$120K - $160K',
      location: 'Seattle, WA',
      priority: 'medium',
      notes: 'Applied through LinkedIn, no response yet',
      contactPerson: 'Sarah Johnson',
      jobUrl: 'https://careers.microsoft.com/jobs/456',
      resumeVersion: 'Microsoft_Resume_v1.pdf'
    },
    {
      id: 3,
      company: 'Apple',
      position: 'iOS Developer',
      status: 'offer',
      appliedDate: '2024-09-25',
      salary: '$140K - $180K',
      location: 'Cupertino, CA',
      priority: 'high',
      notes: 'Received offer, deadline to respond is Friday',
      contactPerson: 'Mike Wilson',
      jobUrl: 'https://jobs.apple.com/jobs/789',
      resumeVersion: 'Apple_Resume_v3.pdf'
    },
    {
      id: 4,
      company: 'Netflix',
      position: 'Full Stack Developer',
      status: 'rejected',
      appliedDate: '2024-09-20',
      salary: '$130K - $170K',
      location: 'Los Gatos, CA',
      priority: 'medium',
      notes: 'Rejected after technical interview',
      contactPerson: 'Emily Davis',
      jobUrl: 'https://jobs.netflix.com/jobs/101',
      resumeVersion: 'Netflix_Resume_v1.pdf'
    },
    {
      id: 5,
      company: 'Amazon',
      position: 'Software Development Engineer',
      status: 'applied',
      appliedDate: '2024-09-15',
      salary: '$135K - $175K',
      location: 'San Francisco, CA',
      priority: 'high',
      notes: 'Application submitted, waiting for response',
      contactPerson: 'David Brown',
      jobUrl: 'https://amazon.jobs/jobs/112',
      resumeVersion: 'Amazon_Resume_v2.pdf'
    },
    {
      id: 6,
      company: 'Meta',
      position: 'Frontend Engineer',
      status: 'interview',
      appliedDate: '2024-09-10',
      salary: '$145K - $185K',
      location: 'Menlo Park, CA',
      priority: 'high',
      notes: 'Second round interview completed',
      contactPerson: 'Lisa Chen',
      jobUrl: 'https://careers.meta.com/jobs/113',
      resumeVersion: 'Meta_Resume_v1.pdf'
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

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime();
      case 'company':
        return a.company.localeCompare(b.company);
      case 'position':
        return a.position.localeCompare(b.position);
      case 'status':
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/dashboard')}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Job Applications</h1>
                <p className="text-gray-600 mt-1">Manage and track all your job applications</p>
              </div>
            </div>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              <Plus className="h-5 w-5" />
              <span>Add Job</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg border p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-1 items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search jobs or companies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="date">Sort by Date</option>
                <option value="company">Sort by Company</option>
                <option value="position">Sort by Position</option>
                <option value="status">Sort by Status</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                {sortedJobs.length} of {jobs.length} jobs
              </span>
            </div>
          </div>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sortedJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl shadow-lg border p-6 hover:shadow-xl transition-all duration-200 hover:border-primary-200 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center group-hover:from-primary-200 group-hover:to-primary-300 transition-all">
                    <Building className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{job.position}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(job.status)}`}>
                        {getStatusIcon(job.status)}
                        <span className="ml-1 capitalize">{job.status}</span>
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-primary-600 mb-1">{job.company}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="h-4 w-4 mr-1" />
                        {job.salary}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium ${getPriorityColor(job.priority)}`}>
                    <Star className="h-3 w-3 mr-1" />
                    {job.priority}
                  </span>
                  <div className="relative group/menu">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1 z-10 opacity-0 group-hover/menu:opacity-100 transition-opacity">
                      <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </button>
                      <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </button>
                      <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </button>
                      <button className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Applied on:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(job.appliedDate).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Contact:</span>
                  <span className="font-medium text-gray-900">{job.contactPerson}</span>
                </div>

                {job.notes && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{job.notes}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <FileText className="h-4 w-4" />
                    <span>{job.resumeVersion}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                      <Calendar className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sortedJobs.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg border p-12 text-center">
            <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Start by adding your first job application'
              }
            </p>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              <Plus className="h-5 w-5" />
              <span>Add Job Application</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}