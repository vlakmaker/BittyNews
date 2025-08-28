from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from sqlalchemy import select, func, text
from typing import Optional
from ..deps import get_db
from ..models import Article
from ..schemas import Paginated, ArticleDetail
import os

router = APIRouter(prefix="/articles", tags=["articles"])

WRITE_KEY_ENV = "BITTYNEWS_WRITE_KEY"

def require_write_key(x_api_key: Optional[str] = Header(None)):
    expected = os.getenv(WRITE_KEY_ENV)
    if expected and x_api_key != expected:
        raise HTTPException(status_code=401, detail="Invalid API key")

@router.get("", response_model=Paginated)
def list_articles(
    q: Optional[str] = None,
    ai: Optional[bool] = None,
    source: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    saved: Optional[bool] = None,
    interesting: Optional[bool] = None,
    sort: str = "published_at_desc",
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    # FTS path if q provided
    if q:
        base = [
            "FROM articles a",
            "JOIN articles_fts ON articles_fts.rowid = a.id",
            "WHERE articles_fts MATCH :q"
        ]
        params = {"q": q, "limit": page_size, "offset": (page - 1) * page_size}
        def add(cond, key, val):
            base.append(cond); params[key] = val
        if ai is not None: add("AND a.is_ai_relevant = :ai", "ai", int(ai))
        if source: add("AND a.source_name = :source", "source", source)
        if saved is not None: add("AND a.user_saved = :sv", "sv", int(saved))
        if interesting is not None: add("AND a.user_marked_interesting = :intr", "intr", int(interesting))
        if date_from: add("AND a.published_at >= :df", "df", date_from)
        if date_to: add("AND a.published_at < :dt", "dt", date_to)
        order = "a.published_at DESC" if sort == "published_at_desc" else "a.published_at ASC"
        base_sql = " \n".join(base)
        total = db.execute(text(f"SELECT COUNT(*) {base_sql}"), params).scalar_one()
        rows = db.execute(text(f"SELECT a.* {base_sql} ORDER BY {order} LIMIT :limit OFFSET :offset"), params).mappings().all()
        items = [Article(**r) for r in rows]
        return {"items": items, "page": page, "page_size": page_size, "total": total}

    # Non-FTS path
    stmt = select(Article)
    if ai is not None: stmt = stmt.where(Article.is_ai_relevant == ai)
    if source: stmt = stmt.where(Article.source_name == source)
    if saved is not None: stmt = stmt.where(Article.user_saved == saved)
    if interesting is not None: stmt = stmt.where(Article.user_marked_interesting == interesting)
    if date_from: stmt = stmt.where(Article.published_at >= date_from)
    if date_to: stmt = stmt.where(Article.published_at < date_to)
    stmt = stmt.order_by(Article.published_at.desc() if sort=="published_at_desc" else Article.published_at.asc())
    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    items = db.execute(stmt.offset((page-1)*page_size).limit(page_size)).scalars().all()
    return {"items": items, "page": page, "page_size": page_size, "total": total}

@router.get("/{article_id}", response_model=ArticleDetail)
def get_article(article_id: int, db: Session = Depends(get_db)):
    obj = db.get(Article, article_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Not found")
    return obj

@router.post("/{article_id}/save")
def toggle_save(article_id: int, db: Session = Depends(get_db), _=Depends(require_write_key)):
    obj = db.get(Article, article_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Not found")
    obj.user_saved = not bool(obj.user_saved)
    db.add(obj); db.commit()
    return {"saved": obj.user_saved}

@router.post("/{article_id}/interesting")
def toggle_interesting(article_id: int, db: Session = Depends(get_db), _=Depends(require_write_key)):
    obj = db.get(Article, article_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Not found")
    obj.user_marked_interesting = not bool(obj.user_marked_interesting)
    db.add(obj); db.commit()
    return {"interesting": obj.user_marked_interesting}