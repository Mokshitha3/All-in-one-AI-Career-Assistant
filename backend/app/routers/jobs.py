from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.ai_modules.ranking import rank_candidates
from app.ai_modules.recommender import calculate_match
from app.models.application import Application
from app.models.job import Job
from app.models.resume import Resume
from app.models.user import User, UserRole
from app.schemas.job import CandidateRankResponse, JobCreate, JobResponse, RecommendedJobResponse
from app.utils.database import get_db
from app.utils.dependencies import get_current_user, require_roles


router = APIRouter(prefix="/jobs", tags=["Jobs"])


@router.post("/post", response_model=JobResponse, status_code=status.HTTP_201_CREATED)
def post_job(
    payload: JobCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.recruiter, UserRole.admin)),
):
    job = Job(**payload.model_dump(), recruiter_id=current_user.id)
    db.add(job)
    db.commit()
    db.refresh(job)
    return job


@router.get("", response_model=list[JobResponse])
def list_jobs(db: Session = Depends(get_db)):
    return db.query(Job).order_by(Job.created_at.desc()).all()


@router.get("/recommend/{user_id}", response_model=list[RecommendedJobResponse])
def recommend_jobs(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id and current_user.role not in {UserRole.recruiter, UserRole.admin}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You cannot access recommendations for this user")

    latest_resume = db.query(Resume).filter(Resume.user_id == user_id).order_by(Resume.created_at.desc()).first()
    candidate_skills = latest_resume.skills_extracted if latest_resume else []

    jobs = db.query(Job).all()
    recommendations = []
    for job in jobs:
        score, _, missing = calculate_match(candidate_skills, job.skills_required)
        recommendations.append(
            {
                "id": job.id,
                "title": job.title,
                "company": job.company,
                "description": job.description,
                "skills_required": job.skills_required,
                "experience_level": job.experience_level,
                "location": job.location,
                "recruiter_id": job.recruiter_id,
                "created_at": job.created_at,
                "match_percentage": score,
                "missing_skills": missing[:5],
            }
        )
    return sorted(recommendations, key=lambda item: item["match_percentage"], reverse=True)


@router.get("/{job_id}/rank-candidates", response_model=list[CandidateRankResponse])
def get_ranked_candidates(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.recruiter, UserRole.admin)),
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    applications = db.query(Application).filter(Application.job_id == job_id).all()
    candidates = []
    for application in applications:
        resume = db.query(Resume).filter(Resume.user_id == application.user_id).order_by(Resume.created_at.desc()).first()
        if not resume:
            continue
        candidates.append(
            {
                "user_id": application.user.id,
                "candidate_name": application.user.name,
                "email": application.user.email,
                "skills": resume.skills_extracted,
            }
        )
    return rank_candidates(job.skills_required, candidates)
