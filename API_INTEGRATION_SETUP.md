# Real Job API Integration Setup Guide

Your job search application is now configured to fetch real job listings from multiple job APIs! This guide explains how to get API credentials and enable live job searching.

## Overview

The backend now integrates with:
- **JSearch API** (via RapidAPI) - Primary source, most comprehensive
- **Adzuna API** - Backup source for additional listings
- **Mock Data Fallback** - For testing without API keys

## Getting Started (Fast Track - No API Keys Required)

You can test the job search functionality right now with **mock data**:

1. Open `http://localhost:3000/find-jobs` in your browser
2. Search for any job (e.g., "React Developer")
3. Results will show demo jobs from mock database
4. All features work normally with test data

## Setting Up Real APIs (Optional)

### Option 1: JSearch API (Recommended - Most Comprehensive)

**Step 1: Get RapidAPI API Key**
1. Go to https://rapidapi.com/auth/sign-up
2. Sign up for a free account
3. Go to https://rapidapi.com/laimoon/api/jsearch
4. Click "Subscribe to Free" (free tier includes 100 requests/day)
5. Copy your API Key from the top right

**Step 2: Get RapidAPI Host**
- The host is automatically provided: `jsearch.p.rapidapi.com`

**Step 3: Update .env File**
```
RAPIDAPI_KEY=your_key_here_from_rapidapi
RAPIDAPI_HOST=jsearch.p.rapidapi.com
```

### Option 2: Adzuna API (Additional Coverage)

**Step 1: Register for Adzuna API**
1. Go to https://developer.adzuna.com/
2. Click "Sign up"
3. Create account and verify email
4. Go to https://developer.adzuna.com/apps
5. Create a new app
6. Note your `App ID` and `API Key`

**Step 2: Update .env File**
```
ADZUNA_APP_ID=your_app_id_from_adzuna
ADZUNA_APP_KEY=your_api_key_from_adzuna
```

### Option 3: GitHub API (For Tech Jobs - Optional)

**Step 1: Create GitHub Personal Token**
1. Go to https://github.com/settings/tokens
2. Click "Generate new token"
3. Select scope: `public_repo`
4. Generate and copy token

**Step 2: Update .env File**
```
GITHUB_API_TOKEN=your_token_here
```

## Updating Environment Variables

### File Location
`backend/.env`

### Current Template
```
# MongoDB
MONGODB_URI=your_connection_string
JWT_SECRET=your_jwt_secret
UPLOAD_FOLDER=uploads

# API Keys for Job Search
RAPIDAPI_KEY=your_rapidapi_key_here
RAPIDAPI_HOST=jsearch.p.rapidapi.com
ADZUNA_APP_ID=your_adzuna_app_id
ADZUNA_APP_KEY=your_adzuna_api_key
GITHUB_API_TOKEN=your_github_token
```

### How to Update
1. Open `backend/.env` in your editor
2. Replace `your_rapidapi_key_here` with your actual API key
3. Save the file
4. Backend will automatically reload (nodemon)

## Testing the Integration

### Without API Keys (Mock Data)
```bash
# Just search - will use demo data
# No keys needed, everything works as fallback
```

### With API Keys (Live Data)
```bash
# Search for jobs
curl "http://localhost:5000/api/jobs/search?q=React+Developer&location=New+York"

# Get trending jobs
curl "http://localhost:5000/api/jobs/trending"

# Get jobs by skill
curl "http://localhost:5000/api/jobs/by-skill?skill=JavaScript"
```

### Frontend Testing
1. Go to http://localhost:3000/find-jobs
2. Search for a job title (e.g., "Python Developer", "Full Stack Engineer")
3. View results - should show:
   - **With keys**: Real jobs from live APIs
   - **Without keys**: Demo data from mock database
4. Click "Add to Tracker" to save jobs to your dashboard

## How the System Works

### Priority Chain
```
User searches "React Developer"
    ↓
1. Try JSearch API (if RAPIDAPI_KEY exists)
    ↓
2. If results < 10, try Adzuna API (if credentials exist)
    ↓
3. If both fail or no keys, use mock data fallback
    ↓
Display results to user
```

### Job Data Normalization
Raw API responses are converted to standard format:
```javascript
{
  id: "unique_job_id",
  title: "Job Title",
  company: "Company Name",
  location: "City, Country",
  salary: "$X,000 - $Y,000",
  jobType: "full-time|part-time|contract|freelance",
  description: "Job description text...",
  url: "https://apply.here.com",
  source: "API Source Name",
  postedDate: "2 days ago"
}
```

### Error Handling
- If an API fails, system automatically tries the next one
- If all APIs fail, mock data serves as fallback
- No errors are shown to user - search always works

## API Rate Limits

### JSearch (RapidAPI)
- Free tier: 100 requests/day
- Each search = 1 request
- Reset daily

### Adzuna
- Free tier: 10,000 requests/day
- Very generous limit

### Solution for Rate Limits
1. Implement search result caching (coming soon)
2. Use mock data during peak times
3. Upgrade to paid API tier if needed

## Debugging

### Check Backend Logs
When searching, you'll see logs like:
```
🔍 Searching JSearch API with query: React Developer
✅ Found 15 jobs from JSearch
📊 Total jobs found: 15
```

### If Seeing No Results
1. Check backend terminal for error messages
2. Verify API keys are correctly entered in `.env`
3. Check if API rate limit is exceeded
4. Try searching without API keys - mock data should work

### If Seeing "Demo Data"
This is expected if:
- API keys aren't configured
- API rate limit exceeded
- Network connection issue
- Fallback system is working correctly

## Next Steps

1. ✅ **Optional**: Get API keys from services above
2. ✅ **Optional**: Update `backend/.env` with your keys
3. ✅ **Verify**: Restart backend and test search functionality
4. **Celebrate**: You now have live job search integrated!

## Troubleshooting

### "Cannot find module 'axios'"
- Solution: Run `npm install axios` in `backend/` folder
- Already done for you ✓

### API search returns empty results
- Check internet connection
- Verify API keys are correct
- Check if rate limit is exceeded
- Mock data should automatically activate

### Specific API key not working
1. Double-check it's copied correctly (no extra spaces)
2. Verify it's in the correct `.env` variable
3. Test on the API provider's website directly
4. Regenerate the key if needed

### Want to add more APIs?
Edit `backend/src/services/jobAPIService.js`:
1. Add new API integration function
2. Implement response normalization
3. Add to `searchMultipleSources()` method
4. Update `.env` with new credentials

## Security Notes

- ✅ API keys stored in `.env` (not in code)
- ✅ `.env` excluded from git (in `.gitignore`)
- ✅ Never commit `.env` file to repository
- ✅ Keep API keys confidential
- ✅ RapidAPI keys scoped to specific APIs only

## Support

For issues with:
- **JSearch API**: https://rapidapi.com/laimoon/api/jsearch
- **Adzuna API**: https://developer.adzuna.com/
- **Your App**: Check backend logs in terminal

---

**Status**: ✅ Real job API integration ready!
- Frontend searching working
- Backend API routes configured
- Fallback system in place
- Mock data available for testing
