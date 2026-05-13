# 🚀 Deployment Guide

This guide will help you deploy the Job Application Tracker to production using Vercel and GitHub Actions.

## 📋 Prerequisites

- [Vercel Account](https://vercel.com)
- [MongoDB Atlas](https://cloud.mongodb.com) database
- GitHub repository (already set up)
- Domain name (optional)

## 🔧 Environment Variables

### Required Environment Variables

Create a `.env.local` file in the root directory with:

```bash
# Database
MONGODB_URI=your_mongodb_connection_string

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_min_32_characters

# API URL (for production)
NEXT_PUBLIC_API_URL=https://your-backend-url.vercel.app

# Node Environment
NODE_ENV=production
```

### Setting up MongoDB Atlas

1. Create a free account at [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a new cluster
3. Add your IP address to the whitelist (or use 0.0.0.0/0 for all IPs)
4. Create a database user
5. Get your connection string and replace `<password>` with your user password

## 🚀 Deployment Steps

### Step 1: Prepare Your Repository

```bash
# Make sure all changes are committed and pushed
git add .
git commit -m "feat: ready for deployment"
git push origin main
```

### Step 2: Deploy to Vercel

1. **Connect GitHub to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Build Settings:**
   - Framework Preset: Next.js
   - Root Directory: `./` (leave as default)
   - Build Command: `npm run build`
   - Output Directory: `.next` (leave as default)

3. **Add Environment Variables in Vercel:**
   - Go to Project Settings → Environment Variables
   - Add all the variables from your `.env.local` file
   - Make sure to set them for Production, Preview, and Development

### Step 3: Configure Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Navigate to Settings → Domains
3. Add your custom domain
4. Follow the DNS configuration instructions

## 🔄 Continuous Deployment

The repository is already configured with GitHub Actions for automatic deployment:

### What happens automatically:
- ✅ Code quality checks on every push
- ✅ Frontend and backend tests
- ✅ Automatic deployment to Vercel on main branch
- ✅ Build status notifications

### GitHub Secrets Setup

Add these secrets to your GitHub repository:

1. Go to Repository Settings → Secrets and variables → Actions
2. Add the following secrets:

```
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_vercel_org_id
VERCEL_PROJECT_ID=your_vercel_project_id
```

**To get these values:**
- `VERCEL_TOKEN`: Generate in [Vercel Account Settings](https://vercel.com/account/tokens)
- `VERCEL_ORG_ID` & `VERCEL_PROJECT_ID`: Run `npx vercel link` in your project

## 🔍 Monitoring and Maintenance

### Vercel Analytics
- Enable Analytics in your Vercel project settings
- Monitor performance and user interactions

### Error Monitoring
- Check Vercel Functions logs for backend errors
- Monitor application performance in Vercel dashboard

### Database Monitoring
- Monitor MongoDB Atlas metrics
- Set up alerts for high usage or errors

## 🛠️ Environment-Specific Configuration

### Development
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NODE_ENV=development
```

### Staging/Preview
```bash
NEXT_PUBLIC_API_URL=https://your-staging-api.vercel.app
NODE_ENV=staging
```

### Production
```bash
NEXT_PUBLIC_API_URL=https://your-production-api.vercel.app
NODE_ENV=production
```

## 🔒 Security Checklist

- [ ] JWT_SECRET is at least 32 characters long
- [ ] MongoDB Atlas has proper IP restrictions
- [ ] Environment variables are properly set in Vercel
- [ ] CORS is configured for your production domain
- [ ] Rate limiting is enabled (already configured)

## 📊 Performance Optimization

The application is already optimized with:
- ✅ Next.js App Router for optimal loading
- ✅ Image optimization
- ✅ CSS optimization with Tailwind
- ✅ API rate limiting
- ✅ MongoDB connection pooling

## 🆘 Troubleshooting

### Common Issues:

**Build Failures:**
- Check environment variables are set correctly
- Ensure all dependencies are in package.json
- Check build logs in Vercel dashboard

**Database Connection Issues:**
- Verify MongoDB Atlas connection string
- Check IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

**API Issues:**
- Check Vercel Functions logs
- Verify CORS configuration
- Ensure API routes are properly configured

### Getting Help:
- Check the [GitHub Issues](https://github.com/yourusername/job-application-tracker/issues)
- Review Vercel documentation
- Check MongoDB Atlas support

## 🎉 Success!

Once deployed, your Job Application Tracker will be available at:
- **Frontend:** `https://your-project.vercel.app`
- **API:** `https://your-project.vercel.app/api/*`

The application includes:
- 🔐 User authentication with JWT
- 📊 Job application tracking
- 📁 File upload functionality
- 📱 Responsive design
- 🔄 Real-time updates
- 🎨 Beautiful glass morphism UI

---

*Need help? Create an issue in the repository or check the documentation!*