# AI Career Assistant: All-in-one Resume, Portfolio & Job Portal

AI Career Assistant is a production-oriented full-stack platform that helps candidates build ATS-friendly resumes, manage digital portfolios, track applications, receive AI-driven job recommendations, and gives recruiters a workspace to post jobs and rank candidates by skill fit.

## Tech Stack

- Frontend: React, Bootstrap, Axios, Recharts, jsPDF
- Backend: FastAPI, SQLAlchemy, JWT auth, bcrypt password hashing
- Database: PostgreSQL
- AI/ML: spaCy-assisted skill extraction with TF-IDF cosine similarity for job matching
- Deployment: Docker, Docker Compose, environment-based configuration

## Project Structure

```text
ai-career-assistant/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── dashboard/
│       ├── pages/
│       └── services/
├── backend/
│   ├── app/
│   │   ├── ai_modules/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
│   └── requirements.txt
├── database/
│   └── init.sql
└── docker-compose.yml
```

## Core Features

- AI Resume Builder with ATS keyword suggestions, skill extraction, improvement scoring, and PDF export
- Portfolio Management for projects, certifications, GitHub links, and work experience
- Job Tracking with application status, interview stages, and notes
- AI Job Recommendation using extracted resume skills and cosine similarity scoring
- Recruiter Dashboard for posting jobs and ranking applicants by skill match percentage
- Analytics Dashboard with skill gap analysis, profile completeness, readiness score, and notifications
- Secure authentication with role-based access for `candidate`, `recruiter`, and `admin`

## API Endpoints

### Auth

- `POST /register`
- `POST /login`
- `GET /profile/me`

### Resume

- `POST /resume/upload`
- `GET /resume/analyze`

### Portfolio

- `POST /portfolio/create`
- `GET /portfolio/{user_id}`

### Jobs

- `POST /jobs/post`
- `GET /jobs`
- `GET /jobs/recommend/{user_id}`
- `GET /jobs/{job_id}/rank-candidates`

### Applications

- `POST /applications/apply`
- `GET /applications/{user_id}`

### Analytics

- `GET /analytics/dashboard/{user_id}`

## Local Development

### 1. Backend setup

```bash
cd backend
cp .env.example .env
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 2. Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm start
```

### 3. Database

Create a PostgreSQL database named `ai_career_assistant` and run:

```bash
psql -U postgres -d ai_career_assistant -f database/init.sql
```

## Docker Setup

Run the full stack with:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`
- PostgreSQL: `localhost:5432`

## Environment Variables

### Backend

- `DATABASE_URL`
- `SECRET_KEY`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `FRONTEND_URL`

### Frontend

- `REACT_APP_API_URL`

## Seed Data

The database initializer creates demo accounts:

- Candidate: `candidate@example.com`
- Recruiter: `recruiter@example.com`
- Admin: `admin@example.com`
- Password: `Password123!`

It also inserts:

- A parsed sample resume
- A portfolio entry
- Two sample jobs
- One tracked application

## Notes on AI Modules

- `backend/app/ai_modules/skill_extractor.py` uses spaCy when available and safely falls back to a blank English model if the full model is not installed.
- `backend/app/ai_modules/recommender.py` computes cosine similarity between candidate skills and required job skills.
- `backend/app/ai_modules/ranking.py` ranks applicants for recruiter review based on fit score and missing skills.

## Deployment Notes

- Secrets are configured through environment variables.
- The frontend is built into an Nginx image for container deployment.
- The backend is containerized with FastAPI and Uvicorn.
- PostgreSQL bootstrap data is loaded through Docker volume initialization.

## Suggested Next Improvements

- Add refresh tokens and password reset flows
- Add file upload parsing for DOCX and PDF resumes
- Add background jobs and notifications with Celery or RQ
- Add test coverage with Pytest and React Testing Library
