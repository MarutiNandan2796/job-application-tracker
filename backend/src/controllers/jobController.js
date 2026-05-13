const { validationResult } = require('express-validator');
const Job = require('../models/Job');
const fs = require('fs');
const path = require('path');

// @desc    Get all jobs for user
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res) => {
  try {
    const {
      status,
      company,
      position,
      priority,
      sortBy = 'applicationDate',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
      search
    } = req.query;

    // Build query
    const query = { user: req.user.id, isArchived: false };

    // Add filters
    if (status) query.status = status;
    if (company) query.company = new RegExp(company, 'i');
    if (position) query.position = new RegExp(position, 'i');
    if (priority) query.priority = priority;

    // Add search functionality
    if (search) {
      query.$or = [
        { company: new RegExp(search, 'i') },
        { position: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { location: new RegExp(search, 'i') }
      ];
    }

    // Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query
    const jobs = await Job.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum)
      .populate('user', 'name email');

    // Get total count for pagination
    const total = await Job.countDocuments(query);

    res.status(200).json({
      success: true,
      count: jobs.length,
      total,
      pagination: {
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      },
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private
const getJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate('user', 'name email');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create new job
// @route   POST /api/jobs
// @access  Private
const createJob = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Add user to req.body
    req.body.user = req.user.id;

    // Handle file upload if present
    if (req.file) {
      req.body.resume = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path
      };
    }

    const job = await Job.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Job application created successfully',
      data: job
    });
  } catch (error) {
    // If there was a file uploaded but job creation failed, delete the file
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private
const updateJob = async (req, res) => {
  try {
    let job = await Job.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Handle file upload if present
    let oldResumeFile = null;
    if (req.file) {
      // Store old file path for deletion
      if (job.resume && job.resume.path) {
        oldResumeFile = job.resume.path;
      }

      req.body.resume = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path
      };
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    // Delete old resume file if a new one was uploaded
    if (oldResumeFile && req.file) {
      fs.unlink(oldResumeFile, (err) => {
        if (err) console.error('Error deleting old file:', err);
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      data: job
    });
  } catch (error) {
    // If there was a file uploaded but update failed, delete the new file
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Delete associated resume file if exists
    if (job.resume && job.resume.path) {
      fs.unlink(job.resume.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Archive/Unarchive job
// @route   PUT /api/jobs/:id/archive
// @access  Private
const toggleArchiveJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    job.isArchived = !job.isArchived;
    await job.save();

    res.status(200).json({
      success: true,
      message: `Job ${job.isArchived ? 'archived' : 'unarchived'} successfully`,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get job analytics
// @route   GET /api/jobs/analytics
// @access  Private
const getJobAnalytics = async (req, res) => {
  try {
    const analytics = await Job.getAnalytics(req.user.id);

    // Calculate conversion rates
    const statusMap = {};
    analytics.statusCounts.forEach(item => {
      statusMap[item._id] = item.count;
    });

    const applied = statusMap.applied || 0;
    const interview = statusMap.interview || 0;
    const offer = statusMap.offer || 0;
    const rejected = statusMap.rejected || 0;

    const conversionRates = {
      appliedToInterview: applied > 0 ? ((interview / applied) * 100).toFixed(2) : 0,
      interviewToOffer: interview > 0 ? ((offer / interview) * 100).toFixed(2) : 0,
      overallSuccess: applied > 0 ? ((offer / applied) * 100).toFixed(2) : 0
    };

    // Get upcoming interviews and reminders
    const upcomingInterviews = await Job.find({
      user: req.user.id,
      status: 'interview',
      interviewDate: { $gte: new Date() },
      isArchived: false
    }).sort({ interviewDate: 1 }).limit(5);

    const upcomingReminders = await Job.aggregate([
      { $match: { user: req.user._id, isArchived: false } },
      { $unwind: '$reminders' },
      { $match: { 
        'reminders.isCompleted': false,
        'reminders.date': { $gte: new Date() }
      }},
      { $sort: { 'reminders.date': 1 } },
      { $limit: 5 },
      { $project: {
        company: 1,
        position: 1,
        reminder: '$reminders'
      }}
    ]);

    res.status(200).json({
      success: true,
      data: {
        ...analytics,
        conversionRates,
        upcomingInterviews,
        upcomingReminders,
        summary: {
          total: analytics.total,
          applied,
          interview,
          offer,
          rejected
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Download resume file
// @route   GET /api/jobs/:id/resume
// @access  Private
const downloadResume = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    if (!job.resume || !job.resume.path) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    const filePath = path.resolve(job.resume.path);
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'Resume file not found on server'
      });
    }

    res.download(filePath, job.resume.originalName);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  toggleArchiveJob,
  getJobAnalytics,
  downloadResume
};