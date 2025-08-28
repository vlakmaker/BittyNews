from sqlalchemy import Column, Integer, String, DateTime, Boolean, Text
from .db import Base


class Article(Base):
    __tablename__ = "articles"

    id = Column(Integer, primary_key=True, index=True)
    link = Column(String, unique=True, index=True)
    title = Column(String, index=True)
    source_name = Column(String, index=True)
    original_summary = Column(Text)
    published_at = Column(DateTime, index=True)
    fetched_at = Column(DateTime, nullable=True)
    is_ai_relevant = Column(Boolean, default=False, index=True)
    ai_filter_model_used = Column(String, nullable=True)
    llm_summary = Column(Text)
    summarizer_model_used = Column(String, nullable=True)
    sent_in_newsletter_at = Column(DateTime, nullable=True)
    user_saved = Column(Boolean, default=False, index=True)
    user_marked_interesting = Column(Boolean, default=False, index=True)