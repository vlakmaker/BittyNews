export const prerender = false;

export async function POST({ params, request }: { params: { id: string; field: 'save' | 'interesting' }, request: Request }) {
  try {
    const API_BASE = import.meta.env.PUBLIC_API_BASE || 'http://localhost:8070/api';
    const WRITE_KEY = import.meta.env.WRITE_KEY as string | undefined;
    const id = Number(params.id);
    const field = params.field;
    if (!id || (field !== 'save' && field !== 'interesting')) {
      return new Response(JSON.stringify({ error: 'Bad request' }), { status: 400 });
    }

    const res = await fetch(`${API_BASE}/articles/${id}/${field}`, {
      method: 'POST',
      headers: WRITE_KEY ? { 'X-API-Key': WRITE_KEY } : {},
    });
    const body = await res.text();
    return new Response(body, { status: res.status, headers: { 'content-type': res.headers.get('content-type') || 'application/json' } });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: 'Proxy failed', detail: err?.message || String(err) }), { status: 500 });
  }
}

