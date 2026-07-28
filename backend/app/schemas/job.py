from datetime import datetime

from pydantic import BaseModel


class JobCreate(BaseModel):
    title: str
    company: str
    description: str
    skills_required: list[str]
    experience_level: str | None = None
    location: str | None = None


class JobResponse(BaseModel):
    id: int
    title: str
    company: str
    description: str
    skills_required: list[str]
    experience_level: str | None
    location: str | None
    recruiter_id: int | None
    created_at: datetime

    class Config:
        from_attributes = True


class RecommendedJobResponse(JobResponse):
    match_percentage: float
    missing_skills: list[str]


class CandidateRankResponse(BaseModel):
    user_id: int
    candidate_name: str
    email: str
    match_percentage: float
    matched_skills: list[str]
    missing_skills: list[str]
