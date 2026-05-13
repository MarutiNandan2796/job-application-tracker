const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    required: true,
    enum: ['applied', 'interview', 'offer', 'rejected']
  },
  date: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  }
});

const jobSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  company: {
    type: String,
    required: [true, 'Please provide company name'],
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  position: {
    type: String,
    required: [true, 'Please provide position title'],
    trim: true,
    maxlength: [100, 'Position title cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  location: {
    type: String,
    trim: true,
    maxlength: [100, 'Location cannot exceed 100 characters']
  },
  salary: {
    min: {
      type: Number,
      min: 0
    },
    max: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD',
      maxlength: [3, 'Currency code cannot exceed 3 characters']
    }
  },
  status: {
    type: String,
    required: true,
    enum: ['applied', 'interview', 'offer', 'rejected'],
    default: 'applied'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  applicationDate: {
    type: Date,
    default: Date.now
  },
  interviewDate: {
    type: Date
  },
  followUpDate: {
    type: Date
  },
  jobUrl: {
    type: String,
    match: [
      /^https?:\/\/.+/,
      'Please provide a valid URL'
    ]
  },
  contact: {
    name: {
      type: String,
      maxlength: [50, 'Contact name cannot exceed 50 characters']
    },
    email: {
      type: String,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email'
      ]
    },
    phone: {
      type: String,
      maxlength: [20, 'Phone number cannot exceed 20 characters']
    }
  },
  notes: {
    type: String,
    maxlength: [2000, 'Notes cannot exceed 2000 characters']
  },
  resume: {
    filename: String,
    originalName: String,
    path: String,
    uploadDate: {
      type: Date,
      default: Date.now
    }
  },
  statusHistory: [statusHistorySchema],
  tags: [{
    type: String,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  reminders: [{
    type: {
      type: String,
      enum: ['interview', 'followup', 'deadline'],
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    message: {
      type: String,
      required: true,
      maxlength: [200, 'Reminder message cannot exceed 200 characters']
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  }],
  isArchived: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for better query performance
jobSchema.index({ user: 1, status: 1 });
jobSchema.index({ user: 1, applicationDate: -1 });
jobSchema.index({ user: 1, company: 1 });

// Add status to history when status changes
jobSchema.pre('save', function(next) {
  if (this.isModified('status') && !this.isNew) {
    this.statusHistory.push({
      status: this.status,
      date: new Date()
    });
  } else if (this.isNew) {
    this.statusHistory.push({
      status: this.status,
      date: this.applicationDate || new Date()
    });
  }
  next();
});

// Virtual for days since application
jobSchema.virtual('daysSinceApplication').get(function() {
  const now = new Date();
  const diffTime = Math.abs(now - this.applicationDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for upcoming reminders
jobSchema.virtual('upcomingReminders').get(function() {
  const now = new Date();
  return this.reminders.filter(reminder => 
    !reminder.isCompleted && reminder.date > now
  ).sort((a, b) => a.date - b.date);
});

// Static method to get analytics for a user
jobSchema.statics.getAnalytics = async function(userId) {
  const pipeline = [
    { $match: { user: mongoose.Types.ObjectId(userId), isArchived: false } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ];
  
  const statusCounts = await this.aggregate(pipeline);
  
  const total = await this.countDocuments({ user: userId, isArchived: false });
  
  const recentApplications = await this.find({ user: userId, isArchived: false })
    .sort({ applicationDate: -1 })
    .limit(5)
    .select('company position status applicationDate');
  
  return {
    total,
    statusCounts,
    recentApplications
  };
};

module.exports = mongoose.model('Job', jobSchema);