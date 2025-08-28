from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from ..deps import get_db
from ..models import Article
from ..schemas import Stats

router = APIRouter(prefix="/stats", tags=["stats"])

@router.get("", response_model=Stats)
def get_stats(db: Session = Depends(get_db)):
    total = db.scalar(select(func.count(Article.id))) or 0
    ai_rel = db.scalar(select(func.count()).where(Article.is_ai_relevant == True)) or 0
    saved = db.scalar(select(func.count()).where(Article.user_saved == True)) or 0
    interesting = db.scalar(select(func.count()).where(Article.user_marked_interesting == True)) or 0
    sources = [
        {"name": name, "count": cnt}
        for name, cnt in db.execute(select(Article.source_name, func.count()).group_by(Article.source_name)).all()
    ]
    last_ingest_at = db.scalar(select(func.max(Article.published_at)))
    return {
        "total": total,
        "ai_relevant": ai_rel,
        "saved": saved,
        "interesting": interesting,
        "sources": sources,
        "last_ingest_at": last_ingest_at,
    }