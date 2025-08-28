from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class ArticleListItem(BaseModel):
    id: int
    title: str
    source_name: str
    published_at: Optional[datetime] = None
    is_ai_relevant: bool
    user_saved: bool
    user_marked_interesting: bool
    llm_summary: Optional[str] = None
    
    class Config:
        from_attributes = True

class ArticleDetail(ArticleListItem):
    link: str
    original_summary: Optional[str] = None

class Paginated(BaseModel):
    items: List[ArticleListItem]
    page: int
    page_size: int
    total: int

class Stats(BaseModel):
    total: int
    ai_relevant: int
    saved: int
    interesting: int
    sources: list[dict]
    last_ingest_at: Optional[datetime]