from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.models.portfolio import Portfolio
from app.models.user import User, UserRole
from app.schemas.portfolio import PortfolioCreate, PortfolioResponse
from app.utils.database import get_db
from app.utils.dependencies import get_current_user


router = APIRouter(prefix="/portfolio", tags=["Portfolio"])


@router.post("/create", response_model=PortfolioResponse, status_code=status.HTTP_201_CREATED)
def create_portfolio(
    payload: PortfolioCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    portfolio = Portfolio(user_id=current_user.id, **payload.model_dump())
    db.add(portfolio)
    db.commit()
    db.refresh(portfolio)
    return portfolio


@router.get("/{user_id}", response_model=list[PortfolioResponse])
def get_portfolio(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.id != user_id and current_user.role not in {UserRole.recruiter, UserRole.admin}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You cannot view this portfolio")

    return db.query(Portfolio).filter(Portfolio.user_id == user_id).order_by(Portfolio.created_at.desc()).all()
