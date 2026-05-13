# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### POST /auth/login
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /auth/me
Get current user information. (Protected)

### Jobs

#### GET /jobs
Get all jobs for the authenticated user. (Protected)

**Query Parameters:**
- `status` - Filter by job status (applied, interview, offer, rejected)
- `company` - Filter by company name
- `position` - Filter by position
- `priority` - Filter by priority (low, medium, high)
- `search` - Search across company, position, description, location
- `sortBy` - Sort field (default: applicationDate)
- `sortOrder` - Sort order (asc, desc)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

#### POST /jobs
Create a new job application. (Protected)

**Request Body (multipart/form-data):**
```json
{
  "company": "Google",
  "position": "Software Engineer",
  "status": "applied",
  "applicationDate": "2024-01-01",
  "description": "Job description",
  "location": "Remote",
  "priority": "high",
  "salary": {
    "min": 100000,
    "max": 150000,
    "currency": "USD"
  },
  "jobUrl": "https://example.com/job",
  "contact": {
    "name": "Jane Smith",
    "email": "jane@company.com",
    "phone": "+1234567890"
  },
  "notes": "Additional notes",
  "tags": ["remote", "full-time"]
}
```
**File Upload:**
- `resume` - Resume file (PDF, DOC, DOCX)

#### GET /jobs/:id
Get single job by ID. (Protected)

#### PUT /jobs/:id
Update job by ID. (Protected)

#### DELETE /jobs/:id
Delete job by ID. (Protected)

#### PUT /jobs/:id/archive
Archive/unarchive job. (Protected)

#### GET /jobs/analytics
Get job analytics and statistics. (Protected)

#### GET /jobs/:id/resume
Download resume file for a job. (Protected)

### Users (Admin Only)

#### GET /users
Get all users. (Admin)

#### GET /users/:id
Get user by ID. (Admin)

#### PUT /users/:id
Update user by ID. (Admin)

#### DELETE /users/:id
Delete user by ID. (Admin)

#### PUT /users/:id/toggle-status
Activate/deactivate user. (Admin)

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "message": "Error message"
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## File Upload Limits
- Maximum file size: 5MB
- Allowed formats: PDF, DOC, DOCX
- Single file per job application