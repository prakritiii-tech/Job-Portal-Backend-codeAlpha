# Job Board Portal Backend

A backend system for a Job Board Portal built using Node.js, Express.js, and MongoDB. The application allows employers to post jobs and candidates to upload resumes and apply for jobs.

## Features

- User Authentication using JWT
- Role-based Access (Employer & Candidate)
- Job Posting and Management
- Job Search and Filtering
- Resume Upload using Multer
- Job Applications
- Application Status Tracking
- RESTful API Architecture

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer

## Installation

```bash
npm install
```

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run the server:

```bash
npm start
```

## API Endpoints

### Authentication

- POST /api/auth/register
- POST /api/auth/login

### Jobs

- GET /api/jobs
- POST /api/jobs

### Resume

- POST /api/resume/upload

### Applications

- POST /api/applications/apply/:jobId
- GET /api/applications/my

## Author

Sagar Singh Parmar
