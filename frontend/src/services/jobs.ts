import api from './api';

export interface Job {
  _id: string;
  user: string;
  company: string;
  position: string;
  description?: string;
  location?: string;
  salary?: {
    min?: number;
    max?: number;
    currency: string;
  };
  status: 'applied' | 'interview' | 'offer' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  applicationDate: Date;
  interviewDate?: Date;
  followUpDate?: Date;
  jobUrl?: string;
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  notes?: string;
  resume?: {
    filename: string;
    originalName: string;
    path: string;
    uploadDate: Date;
  };
  statusHistory: Array<{
    status: string;
    date: Date;
    notes?: string;
  }>;
  tags: string[];
  reminders: Array<{
    type: 'interview' | 'followup' | 'deadline';
    date: Date;
    message: string;
    isCompleted: boolean;
  }>;
  isArchived: boolean;
  daysSinceApplication: number;
  upcomingReminders: Array<{
    type: string;
    date: Date;
    message: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobFormData {
  company: string;
  position: string;
  description?: string;
  location?: string;
  salary?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  status: 'applied' | 'interview' | 'offer' | 'rejected';
  priority?: 'low' | 'medium' | 'high';
  applicationDate?: Date;
  interviewDate?: Date;
  followUpDate?: Date;
  jobUrl?: string;
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  notes?: string;
  tags?: string[];
  reminders?: Array<{
    type: 'interview' | 'followup' | 'deadline';
    date: Date;
    message: string;
  }>;
}

export interface JobsResponse {
  success: boolean;
  count: number;
  total: number;
  pagination: {
    page: number;
    limit: number;
    pages: number;
  };
  data: Job[];
}

export interface JobAnalytics {
  total: number;
  statusCounts: Array<{
    _id: string;
    count: number;
  }>;
  recentApplications: Array<{
    _id: string;
    company: string;
    position: string;
    status: string;
    applicationDate: Date;
  }>;
  conversionRates: {
    appliedToInterview: string;
    interviewToOffer: string;
    overallSuccess: string;
  };
  upcomingInterviews: Job[];
  upcomingReminders: Array<{
    company: string;
    position: string;
    reminder: {
      type: string;
      date: Date;
      message: string;
    };
  }>;
  summary: {
    total: number;
    applied: number;
    interview: number;
    offer: number;
    rejected: number;
  };
}

export interface JobQueryParams {
  status?: string;
  company?: string;
  position?: string;
  priority?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  search?: string;
}

// Job API functions
export const jobService = {
  // Get all jobs with filters and pagination
  getJobs: async (params?: JobQueryParams): Promise<JobsResponse> => {
    const queryString = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryString.append(key, value.toString());
        }
      });
    }

    const response = await api.get(`/jobs?${queryString.toString()}`);
    return response.data;
  },

  // Get single job by ID
  getJob: async (id: string): Promise<{ success: boolean; data: Job }> => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  // Create new job
  createJob: async (data: JobFormData, resume?: File): Promise<{ success: boolean; data: Job; message: string }> => {
    const formData = new FormData();
    
    // Append job data
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (typeof value === 'object' && !Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    // Append resume file if provided
    if (resume) {
      formData.append('resume', resume);
    }

    const response = await api.post('/jobs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update job
  updateJob: async (id: string, data: Partial<JobFormData>, resume?: File): Promise<{ success: boolean; data: Job; message: string }> => {
    const formData = new FormData();
    
    // Append job data
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (typeof value === 'object' && !Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    // Append resume file if provided
    if (resume) {
      formData.append('resume', resume);
    }

    const response = await api.put(`/jobs/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete job
  deleteJob: async (id: string): Promise<{ success: boolean; message: string }> => {
    const response = await api.delete(`/jobs/${id}`);
    return response.data;
  },

  // Archive/Unarchive job
  toggleArchiveJob: async (id: string): Promise<{ success: boolean; data: Job; message: string }> => {
    const response = await api.put(`/jobs/${id}/archive`);
    return response.data;
  },

  // Get job analytics
  getJobAnalytics: async (): Promise<{ success: boolean; data: JobAnalytics }> => {
    const response = await api.get('/jobs/analytics');
    return response.data;
  },

  // Download resume
  downloadResume: async (id: string): Promise<Blob> => {
    const response = await api.get(`/jobs/${id}/resume`, {
      responseType: 'blob',
    });
    return response.data;
  },
};