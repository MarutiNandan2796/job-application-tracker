const express = require('express');
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  toggleArchiveJob,
  getJobAnalytics,
  downloadResume
} = require('../controllers/jobController');
const { protect } = require('../middleware/auth');
const { upload, handleMulterError } = require('../middleware/upload');
const { validateJob } = require('../utils/validators');

const router = express.Router();

// All routes are protected
router.use(protect);

// Routes
router.route('/')
  .get(getJobs)
  .post(upload.single('resume'), handleMulterError, validateJob, createJob);

router.get('/analytics', getJobAnalytics);

router.route('/:id')
  .get(getJob)
  .put(upload.single('resume'), handleMulterError, validateJob, updateJob)
  .delete(deleteJob);

router.put('/:id/archive', toggleArchiveJob);
router.get('/:id/resume', downloadResume);

module.exports = router;