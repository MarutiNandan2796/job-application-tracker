# 🔧 Contributing to Job Application Tracker

Thank you for your interest in contributing to the Job Application Tracker! This document provides guidelines and information for contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Process](#contributing-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## 🤝 Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code:

- **Be respectful** and inclusive
- **Be collaborative** and constructive
- **Be patient** with newcomers
- **Focus on what's best** for the community

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- MongoDB Atlas account (for database)
- Basic knowledge of React, Next.js, and Node.js

### Development Setup

1. **Fork and clone the repository:**
```bash
git clone https://github.com/yourusername/job-application-tracker.git
cd job-application-tracker
```

2. **Install dependencies:**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

3. **Set up environment variables:**
```bash
# Copy environment template
cp .env.example .env.local

# Edit with your values
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_super_secret_jwt_key
# NEXT_PUBLIC_API_URL=http://localhost:3001
```

4. **Start development servers:**
```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
npm run dev
```

## 🔄 Contributing Process

1. **Check existing issues** or create a new one
2. **Comment on the issue** to let others know you're working on it
3. **Fork the repository** and create a feature branch
4. **Make your changes** following our coding standards
5. **Test your changes** thoroughly
6. **Submit a pull request** with a clear description

## 📁 Project Structure

```
job-application-tracker/
├── .github/                 # GitHub templates and workflows
├── .next/                   # Next.js build output
├── backend/                 # Backend API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   └── utils/           # Utility functions
│   └── package.json
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   ├── context/             # React context providers
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility libraries
│   └── types/               # TypeScript type definitions
├── package.json
└── README.md
```

## 💻 Coding Standards

### Frontend (Next.js/React)

- **TypeScript:** Use TypeScript for all new code
- **Components:** Use functional components with hooks
- **Styling:** Use Tailwind CSS for styling
- **File naming:** Use kebab-case for files, PascalCase for components

```typescript
// ✅ Good
interface JobApplicationProps {
  job: Job;
  onUpdate: (job: Job) => void;
}

const JobApplication: React.FC<JobApplicationProps> = ({ job, onUpdate }) => {
  // Component logic
};
```

### Backend (Node.js/Express)

- **ES6+:** Use modern JavaScript features
- **Async/Await:** Prefer async/await over promises
- **Error Handling:** Always handle errors properly
- **Validation:** Validate all inputs

```javascript
// ✅ Good
const createJob = async (req, res) => {
  try {
    const { error } = jobValidationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
```

### General Guidelines

- **Comments:** Write meaningful comments for complex logic
- **Functions:** Keep functions small and focused
- **Variables:** Use descriptive variable names
- **Constants:** Use UPPER_SNAKE_CASE for constants

## 🧪 Testing Guidelines

### Frontend Testing
```bash
# Run frontend tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Backend Testing
```bash
# Run backend tests
cd backend
npm test

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Write tests for all new features
- Test both success and error cases
- Use descriptive test names
- Mock external dependencies

```javascript
// ✅ Good test example
describe('Job Controller', () => {
  it('should create a new job application successfully', async () => {
    const mockJob = { title: 'Developer', company: 'TechCorp' };
    const response = await request(app)
      .post('/api/jobs')
      .send(mockJob)
      .expect(201);
    
    expect(response.body.title).toBe(mockJob.title);
  });
});
```

## 📝 Commit Guidelines

Use conventional commits for clear history:

### Commit Types
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

### Examples
```bash
feat: add job application status filter
fix: resolve authentication token expiration issue
docs: update API documentation for job endpoints
style: improve responsive design for mobile devices
refactor: optimize database queries for better performance
test: add unit tests for user authentication
chore: update dependencies to latest versions
```

## 🔍 Pull Request Process

### Before Submitting

- [ ] Code follows the project's style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated if needed
- [ ] Tests added/updated and passing
- [ ] No new warnings or errors

### PR Template

Use the provided PR template and include:

1. **Clear description** of changes
2. **Type of change** (feature, fix, etc.)
3. **Related issues** (if any)
4. **Testing information**
5. **Screenshots** (for UI changes)

### Review Process

1. **Automated checks** must pass (CI/CD pipeline)
2. **Code review** by maintainers
3. **Testing** on multiple environments
4. **Approval** from at least one maintainer
5. **Merge** into main branch

## 🎯 Development Focus Areas

We welcome contributions in these areas:

### High Priority
- 🐛 Bug fixes and performance improvements
- 🔒 Security enhancements
- 📱 Mobile responsiveness improvements
- ♿ Accessibility features

### Medium Priority
- ✨ New features (see open issues)
- 🎨 UI/UX improvements
- 📊 Analytics and reporting features
- 🔄 Integration with job boards

### Low Priority
- 📚 Documentation improvements
- 🧪 Additional test coverage
- 🔧 Developer experience improvements

## 💡 Feature Requests

Before implementing new features:

1. **Check existing issues** for similar requests
2. **Create a feature request** issue if none exists
3. **Discuss the approach** with maintainers
4. **Get approval** before starting development

## 🆘 Getting Help

- **Documentation:** Check the README and DEPLOYMENT guides
- **Issues:** Browse existing issues for answers
- **Discussions:** Use GitHub Discussions for questions
- **Contact:** Reach out to maintainers for guidance

## 🏆 Recognition

Contributors are recognized in:
- **Contributors section** in README
- **Release notes** for significant contributions
- **Special mentions** in project updates

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Express.js Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Thank you for contributing to the Job Application Tracker! 🎉**

Every contribution, no matter how small, helps make this project better for everyone.