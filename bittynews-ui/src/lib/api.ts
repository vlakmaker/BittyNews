const API_BASE = import.meta.env.PUBLIC_API_BASE || 'http://localhost:8070/api';

export type Article = {
  id: number;
  title: string;
  source_name: string;
  published_at?: string | null;
  is_ai_relevant: boolean;
  user_saved: boolean;
  user_marked_interesting: boolean;
  llm_summary?: string | null;
  link?: string;
  original_summary?: string | null;
};

export type Page<T> = { items: T[]; page: number; page_size: number; total: number };

export async function listArticles(params: Record<string, any> = {}): Promise<Page<Article>> {
  const qs = new URLSearchParams(Object.entries(params).filter(([_, v]) => v !== undefined && v !== null));
  const res = await fetch(`${API_BASE}/articles?${qs.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export async function getArticle(id: number): Promise<Article> {
  const res = await fetch(`${API_BASE}/articles/${id}`);
  if (!res.ok) throw new Error('Not found');
  return res.json();
}

export async function toggle(id: number, field: 'save' | 'interesting') {
  const clientKey = import.meta.env.PUBLIC_WRITE_KEY as string | undefined;
  // Prefer proxy endpoint to avoid exposing keys in production
  if (!clientKey) {
    const res = await fetch(`/api/toggle/${id}/${field}`, { method: 'POST' });
    if (!res.ok) throw new Error('Toggle failed');
    return res.json();
  }
  // Fallback: direct call with dev-only PUBLIC_WRITE_KEY
  const res = await fetch(`${API_BASE}/articles/${id}/${field}`, {
    method: 'POST',
    headers: { 'X-API-Key': clientKey },
  });
  if (!res.ok) throw new Error('Toggle failed');
  return res.json();
}

export async function getStats() {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}
