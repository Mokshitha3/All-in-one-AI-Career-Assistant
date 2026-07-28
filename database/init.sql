CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'userrole') THEN
        CREATE TYPE userrole AS ENUM ('candidate', 'recruiter', 'admin');
    END IF;
END $$;

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role userrole NOT NULL DEFAULT 'candidate',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resumes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    resume_text TEXT NOT NULL,
    skills_extracted JSONB NOT NULL DEFAULT '[]'::jsonb,
    ats_keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
    ai_suggestions JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS portfolios (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    project_title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    github_link VARCHAR(255),
    skills JSONB NOT NULL DEFAULT '[]'::jsonb,
    certifications JSONB NOT NULL DEFAULT '[]'::jsonb,
    work_experience TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    company VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    skills_required JSONB NOT NULL DEFAULT '[]'::jsonb,
    experience_level VARCHAR(100),
    location VARCHAR(120),
    recruiter_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL DEFAULT 'Applied',
    note TEXT,
    interview_stage VARCHAR(100),
    applied_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email, password_hash, role)
VALUES
    ('Aarav Sharma', 'candidate@example.com', crypt('Password123!', gen_salt('bf')), 'candidate'),
    ('Meera Kapoor', 'recruiter@example.com', crypt('Password123!', gen_salt('bf')), 'recruiter'),
    ('System Admin', 'admin@example.com', crypt('Password123!', gen_salt('bf')), 'admin')
ON CONFLICT (email) DO NOTHING;

INSERT INTO resumes (user_id, resume_text, skills_extracted, ats_keywords, ai_suggestions)
SELECT
    u.id,
    'Full-stack developer with 4 years of experience building React, FastAPI, PostgreSQL, Docker, and AWS-based systems. Led cross-functional delivery, improved performance by 35%, and shipped machine learning features for career platforms.',
    '["react", "fastapi", "postgresql", "docker", "aws", "machine learning", "leadership"]'::jsonb,
    '["react", "fastapi", "postgresql", "docker", "aws", "experience", "impact"]'::jsonb,
    '["Quantify two additional achievements to improve ATS scoring.", "Highlight portfolio outcomes with links.", "Tailor summary for target backend or full-stack roles."]'::jsonb
FROM users u
WHERE u.email = 'candidate@example.com'
  AND NOT EXISTS (SELECT 1 FROM resumes r WHERE r.user_id = u.id);

INSERT INTO portfolios (user_id, project_title, description, github_link, skills, certifications, work_experience)
SELECT
    u.id,
    'AI Career Assistant',
    'Built an AI-driven platform for resume optimization, job tracking, recruiter ranking, and analytics dashboards.',
    'https://github.com/example/ai-career-assistant',
    '["react", "fastapi", "postgresql", "docker", "nlp"]'::jsonb,
    '["AWS Cloud Practitioner", "Google Data Analytics"]'::jsonb,
    'Worked as a software engineer delivering scalable recruiting and productivity tools.'
FROM users u
WHERE u.email = 'candidate@example.com'
  AND NOT EXISTS (SELECT 1 FROM portfolios p WHERE p.user_id = u.id);

INSERT INTO jobs (title, company, description, skills_required, experience_level, location, recruiter_id)
SELECT
    'Full Stack AI Engineer',
    'TalentForge',
    'Build AI-enhanced candidate workflows using React, FastAPI, PostgreSQL, Docker, and AWS.',
    '["react", "fastapi", "postgresql", "docker", "aws", "nlp"]'::jsonb,
    'Mid-Level',
    'Bengaluru',
    u.id
FROM users u
WHERE u.email = 'recruiter@example.com'
  AND NOT EXISTS (SELECT 1 FROM jobs j WHERE j.title = 'Full Stack AI Engineer');

INSERT INTO jobs (title, company, description, skills_required, experience_level, location, recruiter_id)
SELECT
    'Backend Platform Developer',
    'CareerStack',
    'Develop scalable REST APIs with Python, FastAPI, PostgreSQL, CI/CD, and cloud deployment.',
    '["python", "fastapi", "postgresql", "docker", "ci/cd", "aws"]'::jsonb,
    'Mid-Level',
    'Hyderabad',
    u.id
FROM users u
WHERE u.email = 'recruiter@example.com'
  AND NOT EXISTS (SELECT 1 FROM jobs j WHERE j.title = 'Backend Platform Developer');

INSERT INTO applications (user_id, job_id, status, note, interview_stage)
SELECT
    candidate.id,
    job.id,
    'Interview',
    'Great alignment with platform engineering and AI workflows.',
    'Technical Round'
FROM users candidate
CROSS JOIN jobs job
WHERE candidate.email = 'candidate@example.com'
  AND job.title = 'Full Stack AI Engineer'
  AND NOT EXISTS (
      SELECT 1
      FROM applications a
      WHERE a.user_id = candidate.id AND a.job_id = job.id
  );
