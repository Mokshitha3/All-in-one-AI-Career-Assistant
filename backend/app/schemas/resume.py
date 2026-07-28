from datetime import datetime

from pydantic import BaseModel, Field


class ResumeCreate(BaseModel):
    resume_text: str = Field(min_length=30)


class ResumeResponse(BaseModel):
    id: int
    user_id: int
    resume_text: str
    skills_extracted: list[str]
    ats_keywords: list[str]
    ai_suggestions: list[str]
    created_at: datetime

    class Config:
        from_attributes = True


class ResumeAnalysisResponse(BaseModel):
    skills_extracted: list[str]
    ats_keywords: list[str]
    ai_suggestions: list[str]
    strengths: list[str]
    improvement_score: int
