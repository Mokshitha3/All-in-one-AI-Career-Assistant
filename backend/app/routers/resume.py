from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.ai_modules.skill_extractor import extract_skills, generate_resume_suggestions, suggest_ats_keywords
from app.models.resume import Resume
from app.models.user import User
from app.schemas.resume import ResumeAnalysisResponse, ResumeCreate, ResumeResponse
from app.utils.database import get_db
from app.utils.dependencies import get_current_user


router = APIRouter(prefix="/resume", tags=["Resume"])


@router.post("/upload", response_model=ResumeResponse, status_code=status.HTTP_201_CREATED)
def upload_resume(
    payload: ResumeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    skills = extract_skills(payload.resume_text)
    ats_keywords = suggest_ats_keywords(payload.resume_text, skills)
    suggestions = generate_resume_suggestions(payload.resume_text, skills)

    resume = Resume(
        user_id=current_user.id,
        resume_text=payload.resume_text,
        skills_extracted=skills,
        ats_keywords=ats_keywords,
        ai_suggestions=suggestions,
    )
    db.add(resume)
    db.commit()
    db.refresh(resume)
    return resume


@router.get("/analyze", response_model=ResumeAnalysisResponse)
def analyze_resume(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.created_at.desc()).first()
    if not resume:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No resume found for analysis")

    strengths = []
    if len(resume.skills_extracted) >= 6:
        strengths.append("Strong skill coverage for ATS systems.")
    if "%" in resume.resume_text:
        strengths.append("Resume includes quantified achievements.")
    if "github" in resume.resume_text.lower():
        strengths.append("Resume includes portfolio visibility through GitHub.")
    if not strengths:
        strengths.append("Found a solid starting point with room for optimization.")

    improvement_score = min(100, 55 + len(resume.skills_extracted) * 5 + (10 if "%" in resume.resume_text else 0))

    return ResumeAnalysisResponse(
        skills_extracted=resume.skills_extracted,
        ats_keywords=resume.ats_keywords,
        ai_suggestions=resume.ai_suggestions,
        strengths=strengths,
        improvement_score=improvement_score,
    )
