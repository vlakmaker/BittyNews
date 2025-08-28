CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_ai ON articles(is_ai_relevant, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_source ON articles(source_name, published_at DESC);