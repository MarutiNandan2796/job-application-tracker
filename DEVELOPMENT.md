# Development Guide

## Project Structure

```
job-application-tracker/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── utils/          # Utility functions
│   │   └── server.js       # Main server file
│   ├── uploads/            # File uploads
│   ├── package.json
│   ├── .env.example        # Environment template
│   └── .gitignore
├── frontend/               # Next.js React app
│   ├── src/
│   │   ├── app/           # Next.js 13+ app directory
│   │   │   ├── auth/      # Authentication pages
│   │   │   ├── dashboard/ # Dashboard pages
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context providers
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
│   ├── public/            # Static assets
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── .env.local
├── README.md
├── API_DOCS.md
├── setup.bat/.sh          # Setup scripts
├── start.bat              # Quick start script (Windows)
└── LICENSE
```

## Prerequisites

- Node.js 18+ 
- MongoDB 6.0+
- Git

## Environment Setup

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-tracker
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Development Workflow

### 1. First Time Setup
```bash
# Windows
setup.bat

# Linux/Mac
chmod +x setup.sh
./setup.sh
```

### 2. Start Development Servers

#### Option A: Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

#### Option B: Quick Start (Windows)
```bash
start.bat
```

### 3. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## Database Schema

### User Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  preferences: {
    emailNotifications: Boolean,
    reminderFrequency: String
  },
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Job Collection
```javascript
{
  user: ObjectId (ref: User),
  company: String,
  position: String,
  description: String,
  location: String,
  salary: {
    min: Number,
    max: Number,
    currency: String
  },
  status: String (enum: ['applied', 'interview', 'offer', 'rejected']),
  priority: String (enum: ['low', 'medium', 'high']),
  applicationDate: Date,
  interviewDate: Date,
  followUpDate: Date,
  jobUrl: String,
  contact: {
    name: String,
    email: String,
    phone: String
  },
  notes: String,
  resume: {
    filename: String,
    originalName: String,
    path: String,
    uploadDate: Date
  },
  statusHistory: [{
    status: String,
    date: Date,
    notes: String
  }],
  tags: [String],
  reminders: [{
    type: String (enum: ['interview', 'followup', 'deadline']),
    date: Date,
    message: String,
    isCompleted: Boolean
  }],
  isArchived: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Key Features Implementation

### Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes middleware
- Role-based access control

### File Upload
- Multer middleware for resume uploads
- File type validation (PDF, DOC, DOCX)
- File size limits (5MB)
- Secure file storage

### API Features
- RESTful API design
- Input validation with express-validator
- Error handling middleware
- Request rate limiting
- CORS configuration

### Frontend Features
- Next.js 13+ App Router
- TypeScript support
- Tailwind CSS styling
- React Query for API calls
- Context API for state management
- Form handling with validation

## Common Commands

```bash
# Backend
npm run dev          # Start development server
npm start           # Start production server
npm test            # Run tests

# Frontend
npm run dev         # Start development server
npm run build       # Build for production
npm start          # Start production server
npm run lint       # Run ESLint
```

## Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## Deployment

### Backend Deployment
1. Set environment variables
2. Install dependencies: `npm install --production`
3. Start server: `npm start`

### Frontend Deployment
1. Build application: `npm run build`
2. Deploy to Vercel/Netlify or serve with: `npm start`

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env

2. **CORS Issues**
   - Verify CLIENT_URL in backend .env
   - Check NEXT_PUBLIC_API_URL in frontend .env.local

3. **File Upload Issues**
   - Check uploads directory permissions
   - Verify file size limits

4. **JWT Token Issues**
   - Ensure JWT_SECRET is set
   - Check token expiration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Create an issue on GitHub