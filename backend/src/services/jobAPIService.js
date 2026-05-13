const axios = require('axios');

// Job API Integration Service
class JobAPIService {
  constructor() {
    this.rapidAPIKey = process.env.RAPIDAPI_KEY;
    this.rapidAPIHost = process.env.RAPIDAPI_HOST;
    this.adzunaAppId = process.env.ADZUNA_APP_ID;
    this.adzunaApiKey = process.env.ADZUNA_APP_KEY;
  }

  // Search jobs using JSearch API (RapidAPI)
  async searchJobsJSearch(query, options = {}) {
    try {
      const params = {
        query: query,
        page: options.page || 1,
        num_pages: 1,
        date_posted: options.datePosted || 'month',
        ...options.filters
      };

      if (options.location) {
        params.location = options.location;
      }

      console.log('🔍 Searching JSearch API with query:', query);

      const response = await axios.get('https://jsearch.p.rapidapi.com/search', {
        params,
        headers: {
          'X-RapidAPI-Key': this.rapidAPIKey,
          'X-RapidAPI-Host': this.rapidAPIHost
        }
      });

      return this.normalizeJSearchResults(response.data);
    } catch (error) {
      console.error('JSearch API error:', error.message);
      return [];
    }
  }

  // Search jobs using Adzuna API
  async searchJobsAdzuna(query, options = {}) {
    try {
      const params = {
        app_id: this.adzunaAppId,
        app_key: this.adzunaApiKey,
        what: query,
        results_per_page: 20,
        page: options.page || 1
      };

      if (options.location) {
        params.where = options.location;
      }

      console.log('🔍 Searching Adzuna API with query:', query);

      const response = await axios.get('https://api.adzuna.com/v1/api/jobs/gb/search/1', {
        params
      });

      return this.normalizeAdzunaResults(response.data);
    } catch (error) {
      console.error('Adzuna API error:', error.message);
      return [];
    }
  }

  // Normalize JSearch results
  normalizeJSearchResults(data) {
    if (!data.data || !Array.isArray(data.data)) {
      return [];
    }

    return data.data.map(job => ({
      id: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      location: this.parseLocation(job.job_location),
      salary: this.parseSalary(job.job_min_salary, job.job_max_salary),
      jobType: this.parseJobType(job.job_employment_type),
      description: job.job_description,
      url: job.job_apply_link,
      source: job.job_publisher || 'Job Portal',
      postedDate: this.formatDate(job.job_posted_at_datetime_utc),
      jobHighlight: job.job_highlights,
      requirements: job.job_required_skills || []
    }));
  }

  // Normalize Adzuna results
  normalizeAdzunaResults(data) {
    if (!data.results || !Array.isArray(data.results)) {
      return [];
    }

    return data.results.map(job => ({
      id: job.id,
      title: job.title,
      company: job.company.display_name,
      location: job.location.display_name,
      salary: job.salary_is_predicted ? null : this.formatAdzunaSalary(job.salary_min, job.salary_max),
      jobType: 'full-time',
      description: job.description,
      url: job.redirect_url,
      source: 'Adzuna',
      postedDate: job.created
    }));
  }

  // Parse location
  parseLocation(location) {
    if (!location) return 'Remote';
    if (typeof location === 'string') return location;
    if (location.city) return `${location.city}, ${location.country}`;
    return 'Remote';
  }

  // Parse salary
  parseSalary(min, max) {
    if (!min && !max) return null;
    if (min && max) return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    if (min) return `$${min.toLocaleString()}+`;
    return `$${max.toLocaleString()}`;
  }

  // Format Adzuna salary
  formatAdzunaSalary(min, max) {
    if (!min && !max) return null;
    const minDisplay = Math.round(min / 1000) + 'k';
    const maxDisplay = Math.round(max / 1000) + 'k';
    return `£${minDisplay} - £${maxDisplay}`;
  }

  // Parse job type
  parseJobType(type) {
    if (!type) return 'full-time';
    const normalized = type.toLowerCase();
    if (normalized.includes('part')) return 'part-time';
    if (normalized.includes('temp') || normalized.includes('contract')) return 'contract';
    if (normalized.includes('freelance')) return 'freelance';
    return 'full-time';
  }

  // Format date
  formatDate(dateString) {
    if (!dateString) return 'Recently posted';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  }

  // Search multiple sources in parallel
  async searchMultipleSources(query, options = {}) {
    try {
      console.log('🚀 Searching multiple job sources for:', query);

      let results = [];

      // Try JSearch first (most comprehensive)
      if (this.rapidAPIKey && this.rapidAPIKey !== 'your_rapidapi_key_here') {
        try {
          const jSearchResults = await this.searchJobsJSearch(query, options);
          results = results.concat(jSearchResults);
          console.log(`✅ Found ${jSearchResults.length} jobs from JSearch`);
        } catch (error) {
          console.warn('JSearch failed, continuing with other sources...');
        }
      }

      // Try Adzuna if JSearch has few results
      if (results.length < 10 && this.adzunaAppId && this.adzunaAppId !== 'your_adzuna_app_id') {
        try {
          const adzunaResults = await this.searchJobsAdzuna(query, options);
          results = results.concat(adzunaResults);
          console.log(`✅ Found ${adzunaResults.length} jobs from Adzuna`);
        } catch (error) {
          console.warn('Adzuna failed, continuing...');
        }
      }

      // Remove duplicates
      results = this.removeDuplicates(results);

      console.log(`📊 Total jobs found: ${results.length}`);
      return results;
    } catch (error) {
      console.error('Error searching multiple sources:', error);
      throw error;
    }
  }

  // Remove duplicate jobs
  removeDuplicates(jobs) {
    const seen = new Set();
    return jobs.filter(job => {
      const key = `${job.title}-${job.company}`.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}

module.exports = new JobAPIService();
