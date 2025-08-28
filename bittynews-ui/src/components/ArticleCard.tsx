import React from 'react';
export default function ArticleCard({ item, onOpen }:{ item:any, onOpen:(id:number)=>void }){
  return (
    <article className="card" onClick={() => onOpen(item.id)}>
      <header className="meta">
        <span>{item.source_name}</span>
        {item.is_ai_relevant && <span className="badge">AI</span>}
      </header>
      <h3 style={{margin:0}}>{item.title}</h3>
      {item.llm_summary && <p style={{margin:'6px 0 0 0'}}>{item.llm_summary}</p>}
      <footer className="meta">
        <span>{item.published_at ? new Date(item.published_at).toLocaleString() : '—'}</span>
        <span>{item.user_saved ? 'Saved' : ''}{item.user_marked_interesting ? (item.user_saved ? ' • Interesting' : 'Interesting') : ''}</span>
      </footer>
    </article>
  );
}