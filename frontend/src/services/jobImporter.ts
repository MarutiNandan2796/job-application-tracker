// Service to extract job data from URLs and job posting pages

interface ExtractedJobData {
  title: string;
  company: string;
  location: string;
  salary?: string;
  jobType?: string;
  description?: string;
  applicationUrl?: string;
  source?: string;
}

export const jobImporter = {
  // Extract job data from various URL formats
  extractFromUrl: async (url: string): Promise<ExtractedJobData> => {
    console.log('Extracting job data from URL:', url);

    try {
      // Detect the source platform
      if (url.includes('linkedin.com')) {
        return extractLinkedInJob(url);
      } else if (url.includes('indeed.com')) {
        return extractIndeedJob(url);
      } else if (url.includes('glassdoor.com')) {
        return extractGlassdoorJob(url);
      } else {
        // Generic extraction for company career pages
        return extractGenericJob(url);
      }
    } catch (error) {
      console.error('Error extracting job data:', error);
      throw new Error('Could not extract job data from URL');
    }
  },

  // Parse LinkedIn job URL
  extractLinkedInJob: (url: string): ExtractedJobData => {
    // LinkedIn URL pattern: linkedin.com/jobs/view/XXXXX
    // We'll extract from the page title and meta tags
    return {
      source: 'LinkedIn',
      title: '',
      company: '',
      location: '',
      applicationUrl: url,
    };
  },

  // Parse Indeed job URL
  extractIndeedJob: (url: string): ExtractedJobData => {
    return {
      source: 'Indeed',
      title: '',
      company: '',
      location: '',
      applicationUrl: url,
    };
  },

  // Parse Glassdoor job URL
  extractGlassdoorJob: (url: string): ExtractedJobData => {
    return {
      source: 'Glassdoor',
      title: '',
      company: '',
      location: '',
      applicationUrl: url,
    };
  },

  // Extract job data from generic page
  extractGenericJob: async (url: string): Promise<ExtractedJobData> => {
    // Try to fetch and parse the page
    try {
      const response = await fetch(`/api/jobs/extract?url=${encodeURIComponent(url)}`);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error fetching job data:', error);
    }

    return {
      title: '',
      company: '',
      location: '',
      applicationUrl: url,
    };
  },

  // Parse job data from raw text (job posting copied text)
  parseFromText: (text: string): ExtractedJobData => {
    const lines = text.split('\n').map(line => line.trim()).filter(Boolean);

    let title = '';
    let company = '';
    let location = '';
    let salary = '';

    // Simple heuristic parsing
    if (lines.length > 0) title = lines[0];
    if (lines.length > 1) company = lines[1];
    if (lines.length > 2) location = lines[2];

    // Look for salary pattern
    const salaryMatch = text.match(/\$[\d,]+(?: ?- ?\$[\d,]+)?/);
    if (salaryMatch) salary = salaryMatch[0];

    return {
      title,
      company,
      location,
      salary,
      description: text,
    };
  },
};

// Internal functions
const extractLinkedInJob = (url: string): ExtractedJobData => {
  return {
    source: 'LinkedIn',
    title: '',
    company: '',
    location: '',
    applicationUrl: url,
  };
};

const extractIndeedJob = (url: string): ExtractedJobData => {
  return {
    source: 'Indeed',
    title: '',
    company: '',
    location: '',
    applicationUrl: url,
  };
};

const extractGlassdoorJob = (url: string): ExtractedJobData => {
  return {
    source: 'Glassdoor',
    title: '',
    company: '',
    location: '',
    applicationUrl: url,
  };
};

const extractGenericJob = async (url: string): Promise<ExtractedJobData> => {
  return {
    title: '',
    company: '',
    location: '',
    applicationUrl: url,
  };
};
