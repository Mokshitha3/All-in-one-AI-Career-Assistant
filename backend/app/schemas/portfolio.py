from datetime import datetime

from pydantic import BaseModel, Field, HttpUrl


class PortfolioCreate(BaseModel):
    project_title: str
    description: str
    github_link: HttpUrl | None = None
    skills: list[str] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)
    work_experience: str | None = None


class PortfolioResponse(BaseModel):
    id: int
    user_id: int
    project_title: str
    description: str
    github_link: str | None
    skills: list[str]
    certifications: list[str]
    work_experience: str | None
    created_at: datetime

    class Config:
        from_attributes = True
