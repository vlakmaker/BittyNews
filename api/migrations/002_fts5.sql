CREATE VIRTUAL TABLE IF NOT EXISTS articles_fts USING fts5(
title, original_summary, llm_summary,
content='articles', content_rowid='id'
);


INSERT INTO articles_fts(rowid, title, original_summary, llm_summary)
SELECT id, title, original_summary, llm_summary FROM articles
WHERE NOT EXISTS (SELECT 1 FROM articles_fts WHERE rowid = articles.id);


CREATE TRIGGER IF NOT EXISTS articles_ai
AFTER INSERT ON articles BEGIN
INSERT INTO articles_fts(rowid, title, original_summary, llm_summary)
VALUES (new.id, new.title, new.original_summary, new.llm_summary);
END;


CREATE TRIGGER IF NOT EXISTS articles_ad
AFTER DELETE ON articles BEGIN
INSERT INTO articles_fts(articles_fts, rowid, title, original_summary, llm_summary)
VALUES('delete', old.id, old.title, old.original_summary, old.llm_summary);
END;


CREATE TRIGGER IF NOT EXISTS articles_au
AFTER UPDATE ON articles BEGIN
INSERT INTO articles_fts(articles_fts, rowid, title, original_summary, llm_summary)
VALUES('delete', old.id, old.title, old.original_summary, old.llm_summary);
INSERT INTO articles_fts(rowid, title, original_summary, llm_summary)
VALUES (new.id, new.title, new.original_summary, new.llm_summary);
END;