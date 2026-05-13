'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Calendar,
  Target,
  Award,
  Clock,
  Users,
  Building,
  MapPin,
  DollarSign,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Activity,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';

export default function AnalyticsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [timeRange, setTimeRange] = useState('3months');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedSalary, setSelectedSalary] = useState<string | null>(null);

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
          <p className="text-lg font-medium text-gray-700">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Mock analytics data
  const analytics = {
    overview: {
      totalApplications: 45,
      responseRate: 68,
      interviewRate: 24,
      offerRate: 12,
      averageResponseTime: 7,
      successRate: 15
    },
    trends: {
      applications: [
        { month: 'Jul', count: 8 },
        { month: 'Aug', count: 12 },
        { month: 'Sep', count: 15 },
        { month: 'Oct', count: 10 }
      ],
      responses: [
        { month: 'Jul', count: 5 },
        { month: 'Aug', count: 8 },
        { month: 'Sep', count: 11 },
        { month: 'Oct', count: 7 }
      ]
    },
    statusDistribution: [
      { status: 'Applied', count: 18, percentage: 40, color: 'bg-blue-500' },
      { status: 'Interview', count: 12, percentage: 27, color: 'bg-yellow-500' },
      { status: 'Offer', count: 6, percentage: 13, color: 'bg-green-500' },
      { status: 'Rejected', count: 9, percentage: 20, color: 'bg-red-500' }
    ],
    topCompanies: [
      { company: 'Google', applications: 3, interviews: 2, offers: 1 },
      { company: 'Microsoft', applications: 2, interviews: 1, offers: 1 },
      { company: 'Apple', applications: 2, interviews: 1, offers: 0 },
      { company: 'Amazon', applications: 2, interviews: 0, offers: 0 },
      { company: 'Meta', applications: 1, interviews: 1, offers: 0 }
    ],
    locationStats: [
      { location: 'Remote', count: 15, percentage: 33 },
      { location: 'San Francisco, CA', count: 8, percentage: 18 },
      { location: 'Seattle, WA', count: 6, percentage: 13 },
      { location: 'New York, NY', count: 5, percentage: 11 },
      { location: 'Austin, TX', count: 4, percentage: 9 },
      { location: 'Other', count: 7, percentage: 16 }
    ],
    salaryRanges: [
      { range: '$150K+', count: 12, percentage: 27 },
      { range: '$120K-$150K', count: 15, percentage: 33 },
      { range: '$100K-$120K', count: 10, percentage: 22 },
      { range: '$80K-$100K', count: 6, percentage: 13 },
      { range: 'Below $80K', count: 2, percentage: 5 }
    ]
  };

  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          <button 
            onClick={() => router.push('/jobs')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl hover:scale-105 transform transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Applications</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalApplications}</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% vs last period
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => setSelectedStatus('all')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl hover:scale-105 transform transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Response Rate</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.responseRate}%</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +5% vs average
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => setSelectedStatus('Interview')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl hover:scale-105 transform transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Interview Rate</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.interviewRate}%</p>
                <p className="text-xs text-yellow-600 mt-1 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Industry avg: 22%
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => setSelectedStatus('Offer')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl hover:scale-105 transform transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Offer Rate</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.offerRate}%</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Excellent!
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/calendar')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl hover:scale-105 transform transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Avg Response</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.averageResponseTime}d</p>
                <p className="text-xs text-blue-600 mt-1 flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  Faster than avg
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => router.push('/dashboard')}
            className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl hover:scale-105 transform transition-all duration-200 cursor-pointer text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.overview.successRate}%</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <Target className="h-3 w-3 mr-1" />
                  On track
                </p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </button>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Application Trends */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Application Trends</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Applications</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Responses</span>
                </div>
              </div>
            </div>
            <div className="h-64 flex items-end justify-between space-x-2">
              {analytics.trends.applications.map((data, index) => (
                <button
                  key={data.month}
                  onClick={() => router.push('/jobs')}
                  className="flex-1 flex flex-col items-center hover:opacity-80 transform hover:scale-110 transition-all duration-200 cursor-pointer"
                  title={`${data.count} applications in ${data.month}`}
                >
                  <div className="w-full flex items-end space-x-1 mb-2">
                    <div 
                      className="bg-blue-500 rounded-t w-1/2 hover:bg-blue-600 transition-colors"
                      style={{ height: `${(data.count / 20) * 100}%`, minHeight: '8px' }}
                      title={`Applications: ${data.count}`}
                    ></div>
                    <div 
                      className="bg-green-500 rounded-t w-1/2 hover:bg-green-600 transition-colors"
                      style={{ height: `${(analytics.trends.responses[index].count / 20) * 100}%`, minHeight: '8px' }}
                      title={`Responses: ${analytics.trends.responses[index].count}`}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-600">{data.month}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Status Distribution */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Application Status</h3>
            <div className="space-y-4">
              {analytics.statusDistribution.map((status) => (
                <button
                  key={status.status}
                  onClick={() => setSelectedStatus(selectedStatus === status.status ? null : status.status)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                    selectedStatus === status.status
                      ? 'bg-blue-50 border-2 border-blue-500'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full ${status.color}`}></div>
                    <span className="font-medium text-gray-900">{status.status}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${status.color}`}
                        style={{ width: `${status.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-8">{status.count}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Top Companies */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Top Companies</h3>
            <div className="space-y-4">
              {analytics.topCompanies.map((company, index) => (
                <button
                  key={company.company}
                  onClick={() => setSelectedCompany(selectedCompany === company.company ? null : company.company)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                    selectedCompany === company.company
                      ? 'bg-primary-50 border-2 border-primary-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Building className="h-4 w-4 text-primary-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">{company.company}</p>
                      <p className="text-sm text-gray-600">{company.applications} applications</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{company.interviews} interviews</p>
                    <p className="text-sm text-green-600">{company.offers} offers</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Location Distribution */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Locations</h3>
            <div className="space-y-3">
              {analytics.locationStats.map((location) => (
                <button
                  key={location.location}
                  onClick={() => setSelectedLocation(selectedLocation === location.location ? null : location.location)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg transition-all duration-200 ${
                    selectedLocation === location.location
                      ? 'bg-blue-50 border-l-4 border-l-blue-500'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900">{location.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full"
                        style={{ width: `${location.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-6">{location.count}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Salary Ranges */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Salary Ranges</h3>
            <div className="space-y-3">
              {analytics.salaryRanges.map((salary) => (
                <button
                  key={salary.range}
                  onClick={() => setSelectedSalary(selectedSalary === salary.range ? null : salary.range)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg transition-all duration-200 ${
                    selectedSalary === salary.range
                      ? 'bg-green-50 border-l-4 border-l-green-500'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900">{salary.range}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${salary.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-6">{salary.count}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Insights and Recommendations */}
        <div className="mt-8 bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-6 border border-primary-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📊 Key Insights & Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <button
              onClick={() => router.push('/jobs')}
              className="bg-white p-4 rounded-lg border hover:shadow-lg hover:scale-105 transform transition-all duration-200 text-left"
            >
              <h4 className="font-semibold text-green-600 mb-2">✅ Strengths</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Above-average response rate (68%)</li>
                <li>• Strong interview conversion (24%)</li>
                <li>• Consistent application pace</li>
              </ul>
            </button>
            <button
              onClick={() => router.push('/calendar')}
              className="bg-white p-4 rounded-lg border hover:shadow-lg hover:scale-105 transform transition-all duration-200 text-left"
            >
              <h4 className="font-semibold text-yellow-600 mb-2">⚠️ Areas to Improve</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Follow up more consistently</li>
                <li>• Diversify company targets</li>
                <li>• Prepare better for interviews</li>
              </ul>
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-white p-4 rounded-lg border hover:shadow-lg hover:scale-105 transform transition-all duration-200 text-left"
            >
              <h4 className="font-semibold text-blue-600 mb-2">🎯 Next Steps</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Target 3-5 more applications this week</li>
                <li>• Focus on remote opportunities</li>
                <li>• Network with existing contacts</li>
              </ul>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}