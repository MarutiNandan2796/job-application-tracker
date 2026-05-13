import api from './api';

export interface JobSearchResult {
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

export const jobSearchService = {
  // Search jobs across multiple platforms
  searchJobs: async (query: string, filters?: any): Promise<JobSearchResult[]> => {
    try {
      console.log('Searching for jobs:', query);
      
      const response = await api.get('/search/search', {
        params: {
          q: query,
          location: filters?.location,
          jobType: filters?.jobType,
          salaryMin: filters?.salaryMin,
          salaryMax: filters?.salaryMax,
        }
      });

      return response.data.jobs || [];
    } catch (error) {
      console.error('Job search error:', error);
      throw error;
    }
  },

  // Get trending jobs
  getTrendingJobs: async (location?: string): Promise<JobSearchResult[]> => {
    try {
      const response = await api.get('/search/trending', {
        params: { location }
      });

      return response.data.jobs || [];
    } catch (error) {
      console.error('Trending jobs error:', error);
      return [];
    }
  },

  // Get jobs by skill
  getJobsBySkill: async (skill: string): Promise<JobSearchResult[]> => {
    try {
      const response = await api.get('/search/by-skill', {
        params: { skill }
      });

      return response.data.jobs || [];
    } catch (error) {
      console.error('Jobs by skill error:', error);
      return [];
    }
  },
};
