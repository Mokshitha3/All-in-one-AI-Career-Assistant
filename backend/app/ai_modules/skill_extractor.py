import re
from functools import lru_cache

import spacy


SKILL_KEYWORDS = {
    "python", "java", "javascript", "typescript", "react", "node.js", "fastapi", "flask",
    "sql", "postgresql", "mysql", "mongodb", "docker", "kubernetes", "aws", "azure",
    "html", "css", "tailwind", "bootstrap", "git", "github", "rest", "graphql",
    "machine learning", "nlp", "spacy", "nltk", "tensorflow", "pytorch", "scikit-learn",
    "data analysis", "communication", "leadership", "problem solving", "ci/cd",
    "microservices", "linux", "agile", "scrum", "figma", "ui/ux",
}


@lru_cache(maxsize=1)
def _load_nlp():
    try:
        return spacy.load("en_core_web_sm")
    except Exception:
        return spacy.blank("en")


def extract_skills(resume_text: str) -> list[str]:
    normalized_text = resume_text.lower()
    found_skills = {skill for skill in SKILL_KEYWORDS if skill in normalized_text}

    doc = _load_nlp()(resume_text)
    noun_chunks = set()
    if doc.has_annotation("DEP"):
        noun_chunks = {chunk.text.lower().strip() for chunk in doc.noun_chunks if len(chunk.text.split()) <= 3}

    candidate_terms = noun_chunks.union(set(re.findall(r"[A-Za-z][A-Za-z0-9+.#/\- ]{2,30}", resume_text.lower())))
    for term in candidate_terms:
        cleaned = re.sub(r"\s+", " ", term).strip(" ,.;:-")
        if cleaned in SKILL_KEYWORDS:
            found_skills.add(cleaned)

    return sorted(found_skills)


def suggest_ats_keywords(resume_text: str, extracted_skills: list[str]) -> list[str]:
    keywords = set(extracted_skills)
    if "experience" not in resume_text.lower():
        keywords.add("experience")
    if "impact" not in resume_text.lower():
        keywords.add("impact")
    if "collaboration" not in resume_text.lower():
        keywords.add("collaboration")
    if "leadership" not in resume_text.lower():
        keywords.add("leadership")
    return sorted(keywords)[:12]


def generate_resume_suggestions(resume_text: str, extracted_skills: list[str]) -> list[str]:
    suggestions = []
    if len(extracted_skills) < 6:
        suggestions.append("Add more role-specific technical and soft skills to improve keyword coverage.")
    if "%" not in resume_text:
        suggestions.append("Quantify impact with percentages or measurable business outcomes.")
    if "projects" not in resume_text.lower():
        suggestions.append("Include a dedicated projects section to strengthen ATS relevance.")
    if "certification" not in resume_text.lower():
        suggestions.append("Add certifications or courses to improve credibility for recruiters.")
    if "github" not in resume_text.lower():
        suggestions.append("Include a GitHub or portfolio link so recruiters can verify practical work.")
    return suggestions or ["Resume looks well-optimized. Keep tailoring it to each job description."]
