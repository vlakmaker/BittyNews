import React, { useEffect, useState } from 'react';
import { getArticle, toggle } from '../lib/api';

export default function ArticleDrawer({ id, onClose }:{ id:number|null, onClose:()=>void }){
  const [data, setData] = useState<any>(null);
  useEffect(() => { if (id) getArticle(id).then(setData); else setData(null); }, [id]);
  if (!id) return null;
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer" onClick={e=>e.stopPropagation()}>
        {!data ? <p>Loading…</p> : (
          <>
            <header>
              <h2 style={{margin:0}}>{data.title}</h2>
              <div className="actions">
                <button className="button" onClick={async()=>{ await toggle(data.id,'save'); setData({...data, user_saved: !data.user_saved}); }}> {data.user_saved? 'Unsave':'Save'} </button>
                <button className="button" onClick={async()=>{ await toggle(data.id,'interesting'); setData({...data, user_marked_interesting: !data.user_marked_interesting}); }}> {data.user_marked_interesting? 'Unmark':'Interesting'} </button>
                <button className="button" onClick={onClose}>Close</button>
              </div>
            </header>
            <p className="meta">{data.source_name} • {data.published_at ? new Date(data.published_at).toLocaleString() : '—'}</p>
            {data.llm_summary && <p><strong>Summary:</strong> {data.llm_summary}</p>}
            {data.original_summary && <details open><summary>Original</summary><p>{data.original_summary}</p></details>}
            <p><a href={data.link} target="_blank">Read original ↗</a></p>
          </>
        )}
      </div>
    </div>
  );
}