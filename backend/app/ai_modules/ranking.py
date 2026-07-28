from app.ai_modules.recommender import calculate_match


def rank_candidates(job_skills: list[str], candidates: list[dict]) -> list[dict]:
    ranked = []
    for candidate in candidates:
        score, matched, missing = calculate_match(candidate["skills"], job_skills)
        ranked.append(
            {
                "user_id": candidate["user_id"],
                "candidate_name": candidate["candidate_name"],
                "email": candidate["email"],
                "match_percentage": score,
                "matched_skills": matched,
                "missing_skills": missing,
            }
        )
    return sorted(ranked, key=lambda item: item["match_percentage"], reverse=True)
