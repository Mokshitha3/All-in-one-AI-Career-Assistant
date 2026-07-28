from datetime import datetime

from pydantic import BaseModel


class ApplicationCreate(BaseModel):
    job_id: int
    status: str = "Applied"
    note: str | None = None
    interview_stage: str | None = "Applied"


class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    status: str
    note: str | None
    interview_stage: str | None
    applied_date: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ApplicationDetailResponse(ApplicationResponse):
    job_title: str
    company: str
