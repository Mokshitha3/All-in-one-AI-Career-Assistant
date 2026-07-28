import logging

from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError

from app.models import Base
from app.routers.analytics import router as analytics_router
from app.routers.applications import router as applications_router
from app.routers.auth import router as auth_router
from app.routers.jobs import router as jobs_router
from app.routers.portfolio import router as portfolio_router
from app.routers.resume import router as resume_router
from app.utils.config import settings
from app.utils.database import engine


logger = logging.getLogger(__name__)

app = FastAPI(
    title="AI Career Assistant API",
    version="1.0.0",
    description="AI-powered platform for resumes, portfolios, applications, analytics, and recruiter workflows.",
)


@app.on_event("startup")
def startup_event():
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("Database schema verified successfully.")
    except SQLAlchemyError as exc:
        logger.warning("Database initialization skipped because the connection failed: %s", exc)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/")
def root():
    return {
        "message": "AI Career Assistant API is running.",
        "docs_url": "/docs",
        "health_url": "/health",
    }


@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    return Response(status_code=204)


app.include_router(auth_router)
app.include_router(resume_router)
app.include_router(portfolio_router)
app.include_router(jobs_router)
app.include_router(applications_router)
app.include_router(analytics_router)
