from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.models.application import Application
from app.models.job import Job
from app.models.user import User, UserRole
from app.schemas.application import ApplicationCreate, ApplicationDetailResponse, ApplicationResponse
from app.utils.database import get_db
from app.utils.dependencies import get_current_user


router = APIRouter(prefix="/applications", tags=["Applications"])


@router.post("/apply", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
def apply_to_job(
    payload: ApplicationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    existing_application = (
        db.query(Application)
        .filter(Application.user_id == current_user.id, Application.job_id == payload.job_id)
        .first()
    )
    if existing_application:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="You have already applied to this job")

    job = db.query(Job).filter(Job.id == payload.job_id).first()
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    application = Application(user_id=current_user.id, **payload.model_dump())
    db.add(application)
    db.commit()
    db.refresh(application)
    return application


@router.get("/{user_id}", response_model=list[ApplicationDetailResponse])
def get_applications(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id and current_user.role not in {UserRole.recruiter, UserRole.admin}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You cannot view these applications")

    applications = db.query(Application).filter(Application.user_id == user_id).order_by(Application.updated_at.desc()).all()
    return [
        ApplicationDetailResponse(
            id=application.id,
            user_id=application.user_id,
            job_id=application.job_id,
            status=application.status,
            note=application.note,
            interview_stage=application.interview_stage,
            applied_date=application.applied_date,
            updated_at=application.updated_at,
            job_title=application.job.title,
            company=application.job.company,
        )
        for application in applications
    ]
