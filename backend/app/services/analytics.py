from sqlalchemy.orm import Session

from app.ai_modules.recommender import calculate_match
from app.models.application import Application
from app.models.job import Job
from app.models.portfolio import Portfolio
from app.models.resume import Resume
from app.models.user import User


def build_dashboard(user: User, db: Session, recommended_jobs: list[dict]) -> dict:
    resumes = db.query(Resume).filter(Resume.user_id == user.id).all()
    portfolios = db.query(Portfolio).filter(Portfolio.user_id == user.id).all()
    applications = db.query(Application).filter(Application.user_id == user.id).all()

    latest_resume = resumes[-1] if resumes else None
    skills = latest_resume.skills_extracted if latest_resume else []
    profile_sections = [
        bool(user.name),
        bool(user.email),
        bool(resumes),
        bool(portfolios),
        bool(applications),
        len(skills) >= 5,
    ]
    profile_completeness = int((sum(profile_sections) / len(profile_sections)) * 100)

    positive_statuses = {"interview", "offer", "hired"}
    success_count = sum(1 for application in applications if application.status.lower() in positive_statuses)
    success_rate = round((success_count / len(applications)) * 100, 2) if applications else 0.0

    readiness = min(
        100,
        35 + (15 if latest_resume else 0) + (15 if portfolios else 0) + min(len(skills) * 4, 20) + (15 if applications else 0),
    )

    all_jobs = db.query(Job).all()
    missing_skills = set()
    for job in all_jobs[:10]:
        _, _, missing = calculate_match(skills, job.skills_required)
        missing_skills.update(missing[:2])

    notifications = []
    if recommended_jobs:
        notifications.append(f"{recommended_jobs[0]['title']} is a high-fit role for your current profile.")
    if applications:
        notifications.append(f"You have {len(applications)} active applications to follow up on this week.")
    if not portfolios:
        notifications.append("Complete your portfolio to improve recruiter visibility.")

    return {
        "profile_completeness_score": profile_completeness,
        "application_success_rate": success_rate,
        "interview_readiness_score": readiness,
        "skill_gap_analysis": sorted(missing_skills)[:8],
        "ats_optimization_tips": latest_resume.ai_suggestions[:5] if latest_resume else ["Upload a resume to unlock ATS tips."],
        "recommended_jobs": recommended_jobs[:5],
        "notification_feed": notifications,
    }
