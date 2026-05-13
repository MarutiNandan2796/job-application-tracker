const express = require('express');
const router = express.Router();
const jobAPIService = require('../services/jobAPIService');

// Mock job database for fallback when APIs fail
const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Corp',
    location: 'New York, NY',
    salary: '$120,000 - $160,000',
    jobType: 'full-time',
    description: 'We are looking for an experienced React developer to join our team.',
    url: 'https://example.com/jobs/1',
    source: 'Company Website',
    postedDate: '2 days ago'
  },
  {
    id: '2',
    title: 'Full Stack JavaScript Developer',
    company: 'StartUp Inc',
    location: 'San Francisco, CA',
    salary: '$100,000 - $140,000',
    jobType: 'full-time',
    description: 'Join our fast-growing startup as a Full Stack Developer.',
    url: 'https://example.com/jobs/2',
    source: 'LinkedIn',
    postedDate: '1 day ago'
  },
  {
    id: '3',
    title: 'Node.js Backend Developer',
    company: 'Cloud Systems',
    location: 'Remote',
    salary: '$90,000 - $130,000',
    jobType: 'full-time',
    description: 'Build scalable backend services with Node.js and MongoDB.',
    url: 'https://example.com/jobs/3',
    source: 'Indeed',
    postedDate: '3 days ago'
  }
];

// @desc    Search for jobs from real APIs
// @route   GET /api/jobs/search
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { q, location, jobType } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    console.log('🔎 Searching jobs for query:', q);

    // Try real APIs first
    let results = [];
    try {
      results = await jobAPIService.searchMultipleSources(q, {
        location,
        filters: jobType && jobType !== 'all' ? { employment_type: jobType } : {}
      });
    } catch (error) {
      console.warn('Real API search failed, using mock data:', error.message);
    }

    // Fall back to mock data if no real results
    if (results.length === 0) {
      console.log('💾 Using mock data fallback');
      results = mockJobs.filter(job => 
        q.toLowerCase() === '' || 
        job.title.toLowerCase().includes(q.toLowerCase()) ||
        job.company.toLowerCase().includes(q.toLowerCase()) ||
        job.description.toLowerCase().includes(q.toLowerCase())
      );
    }

    res.status(200).json({
      success: true,
      jobs: results,
      count: results.length,
      source: results.length > 0 && results.length < 5 ? 'Demo Data' : 'Live Job Boards'
    });
  } catch (error) {
    console.error('Job search error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching jobs',
      error: error.message
    });
  }
});

// @desc    Get trending jobs
// @route   GET /api/jobs/trending
// @access  Public
router.get('/trending', async (req, res) => {
  try {
    console.log('📈 Fetching trending jobs');

    let trendingJobs = [];
    try {
      // Search for trending tech jobs
      trendingJobs = await jobAPIService.searchMultipleSources('React Developer', {
        location: 'United States'
      });
    } catch (error) {
      console.warn('Failed to fetch trending jobs from API:', error.message);
    }

    // Fall back to mock data if no trending jobs found
    if (trendingJobs.length === 0) {
      console.log('💾 Using mock data for trending jobs');
      trendingJobs = mockJobs;
    }

    res.status(200).json({
      success: true,
      jobs: trendingJobs.slice(0, 6)
    });
  } catch (error) {
    console.error('Trending jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching trending jobs'
    });
  }
});

// @desc    Get jobs by skill
// @route   GET /api/jobs/by-skill
// @access  Public
router.get('/by-skill', async (req, res) => {
  try {
    const { skill } = req.query;

    if (!skill) {
      return res.status(400).json({
        success: false,
        message: 'Skill parameter is required'
      });
    }

    console.log('🎯 Searching jobs for skill:', skill);

    let results = [];
    try {
      results = await jobAPIService.searchMultipleSources(skill);
    } catch (error) {
      console.warn('Skill search failed:', error.message);
    }

    // Fall back to mock data if no results
    if (results.length === 0) {
      console.log('💾 Using mock data fallback for skill search');
      results = mockJobs.filter(job =>
        job.title.toLowerCase().includes(skill.toLowerCase()) ||
        job.description.toLowerCase().includes(skill.toLowerCase())
      );
    }

    res.status(200).json({
      success: true,
      jobs: results
    });
  } catch (error) {
    console.error('Jobs by skill error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching jobs by skill'
    });
  }
});

// @desc    Extract job data from URL
// @route   GET /api/jobs/extract
// @access  Public
router.get('/extract', async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: 'URL parameter is required'
      });
    }

    console.log('Extracting job data from URL:', url);

    // Parse the URL
    let extractedData = {
      title: '',
      company: '',
      location: '',
      salary: '',
      jobType: '',
      description: '',
      applicationUrl: url,
      source: detectSource(url)
    };

    try {
      // For now, return basic extraction
      // In production, you would use web scraping libraries like Cheerio or Puppeteer
      extractedData = await extractJobData(url, extractedData.source);
    } catch (error) {
      console.log('Could not extract specific data, returning partial:', error.message);
    }

    res.status(200).json({
      success: true,
      ...extractedData
    });
  } catch (error) {
    console.error('Job extraction error:', error);
    res.status(500).json({
      success: false,
      message: 'Error extracting job data'
    });
  }
});

// Detect job portal from URL
const detectSource = (url) => {
  if (url.includes('linkedin.com')) return 'LinkedIn';
  if (url.includes('indeed.com')) return 'Indeed';
  if (url.includes('glassdoor.com')) return 'Glassdoor';
  if (url.includes('monster.com')) return 'Monster';
  if (url.includes('jobs.') || url.includes('careers')) return 'Company';
  return 'Other';
};

// Extract job data based on source
const extractJobData = async (url, source) => {
  // This is a placeholder. In production, you would:
  // 1. Use web scraping (Cheerio, Puppeteer, Playwright)
  // 2. Parse the HTML/DOM to extract job details
  // 3. Handle rate limiting and CORS issues

  // For MVP, return basic data with the URL
  return {
    title: '',
    company: '',
    location: '',
    salary: '',
    jobType: '',
    description: '',
    applicationUrl: url,
    source: source
  };
};

module.exports = router;
