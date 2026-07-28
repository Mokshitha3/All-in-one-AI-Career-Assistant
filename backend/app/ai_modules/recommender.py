from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def calculate_match(candidate_skills: list[str], job_skills: list[str]) -> tuple[float, list[str], list[str]]:
    candidate_skills = sorted(set(skill.lower() for skill in candidate_skills))
    job_skills = sorted(set(skill.lower() for skill in job_skills))

    if not candidate_skills or not job_skills:
        return 0.0, [], job_skills

    corpus = [" ".join(candidate_skills), " ".join(job_skills)]
    matrix = TfidfVectorizer().fit_transform(corpus)
    similarity = cosine_similarity(matrix[0:1], matrix[1:2])[0][0]

    matched = sorted(set(candidate_skills).intersection(job_skills))
    missing = sorted(set(job_skills) - set(candidate_skills))
    return round(similarity * 100, 2), matched, missing
