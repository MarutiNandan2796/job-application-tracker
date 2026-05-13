'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Plus,
  Loader2,
  ExternalLink,
  TrendingUp,
  Filter,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  jobType?: string;
  description?: string;
  url?: string;
  source: string;
  postedDate?: string;
}

export default function FindJobsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const [filters, setFilters] = useState({
    location: '',
    jobType: 'all'
  });

  // Load trending jobs on mount
  useEffect(() => {
    loadTrendingJobs();
  }, []);

  const loadTrendingJobs = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/search/trending');
      const data = await response.json();
      if (data.success) {
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error('Error loading trending jobs:', error);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchQuery.trim()) {
      alert('Please enter a job title or keyword');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const params = new URLSearchParams({
        q: searchQuery,
        location: filters.location,
        jobType: filters.jobType
      });

      const response = await fetch(
        `http://localhost:5000/api/search/search?${params}`
      );
      const data = await response.json();

      if (data.success) {
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error('Search error:', error);
      alert('Error searching jobs. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddJob = (job: Job) => {
    // Store job in session storage
    sessionStorage.setItem(
      'importedJob',
      JSON.stringify({
        company: job.company,
        position: job.title,
        location: job.location,
        description: job.description,
        jobUrl: job.url,
        salary: job.salary,
        jobType: job.jobType,
        source: job.source
      })
    );

    // Redirect to dashboard
    router.push('/dashboard?showAddJob=true');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>

          <h1 className="text-4xl md:text-5xl font-bold mb-3">Find Your Dream Job</h1>
          <p className="text-xl text-primary-100">
            Search thousands of opportunities and track them instantly
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Job title, company, or keywords..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    Search
                  </>
                )}
              </button>
            </div>

            {/* Filters */}
            <div className="flex gap-3 flex-wrap">
              <input
                type="text"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                placeholder="Location or Remote"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
              <select
                value={filters.jobType}
                onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option value="all">All Job Types</option>
                <option value="full-time">Full Time</option>
                <option value="part-time">Part Time</option>
                <option value="contract">Contract</option>
              </select>
            </div>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {!hasSearched ? (
          // Trending Jobs
          <div>
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="h-6 w-6 text-primary-600" />
              <h2 className="text-3xl font-bold text-gray-900">Trending Jobs</h2>
            </div>

            {jobs.length > 0 ? (
              <div className="grid grid-cols-1 gap-4">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} onAddJob={handleAddJob} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No trending jobs available</p>
              </div>
            )}
          </div>
        ) : (
          // Search Results
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Search Results for "{searchQuery}"
              </h2>
              <p className="text-gray-600">
                Found {jobs.length} job{jobs.length !== 1 ? 's' : ''}
              </p>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <div className="text-center">
                  <Loader2 className="h-12 w-12 text-primary-600 animate-spin mx-auto mb-4" />
                  <p className="text-gray-600">Searching for jobs...</p>
                </div>
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} onAddJob={handleAddJob} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-4">No jobs found</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Job Card Component
function JobCard({
  job,
  onAddJob
}: {
  job: Job;
  onAddJob: (job: Job) => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border border-gray-100 group">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {job.title}
          </h3>
          <p className="text-primary-600 font-semibold mb-3">{job.company}</p>

          <div className="flex flex-wrap gap-4 mb-4 text-gray-600 text-sm">
            {job.location && (
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{job.location}</span>
              </div>
            )}
            {job.jobType && (
              <div className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                <span className="capitalize">{job.jobType}</span>
              </div>
            )}
            {job.salary && (
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                <span>{job.salary}</span>
              </div>
            )}
          </div>

          {job.description && (
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">{job.description}</p>
          )}

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="h-3 w-3" />
            <span>{job.source}</span>
            {job.postedDate && <span>• {job.postedDate}</span>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => onAddJob(job)}
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Add Job
          </button>
          {job.url && (
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg text-gray-700 font-medium transition-colors whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4" />
              View
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
