from pydantic import BaseModel

from app.schemas.job import RecommendedJobResponse


class AnalyticsDashboardResponse(BaseModel):
    profile_completeness_score: int
    application_success_rate: float
    interview_readiness_score: int
    skill_gap_analysis: list[str]
    ats_optimization_tips: list[str]
    recommended_jobs: list[RecommendedJobResponse]
    notification_feed: list[str]
