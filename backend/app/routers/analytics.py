from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User, UserRole
from app.routers.jobs import recommend_jobs
from app.schemas.analytics import AnalyticsDashboardResponse
from app.services.analytics import build_dashboard
from app.utils.database import get_db
from app.utils.dependencies import get_current_user


router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/dashboard/{user_id}", response_model=AnalyticsDashboardResponse)
def get_dashboard(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id and current_user.role not in {UserRole.recruiter, UserRole.admin}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You cannot access these analytics")

    target_user = db.query(User).filter(User.id == user_id).first()
    if not target_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    recommended_jobs = recommend_jobs(user_id, db, current_user)
    return build_dashboard(target_user, db, recommended_jobs)
