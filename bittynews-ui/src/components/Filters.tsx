import React, { useState } from 'react';

type Props = { onChange: (p: Record<string, any>) => void, sources?: string[] };
export default function Filters({ onChange, sources = [] }: Props) {
  const [q, setQ] = useState('');
  const [ai, setAi] = useState<'any'|'true'|'false'>('any');
  const [source, setSource] = useState('any');

  function emit() {
    onChange({ q: q || undefined, ai: ai === 'any' ? undefined : ai === 'true', source: source === 'any' ? undefined : source });
  }

  return (
    <div className="controls">
      <input className="input" placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter' && emit()} />
      <select className="select" value={ai} onChange={e=>setAi(e.target.value as any)}>
        <option value="any">AI: Any</option>
        <option value="true">AI: Relevant</option>
        <option value="false">AI: Not relevant</option>
      </select>
      <select className="select" value={source} onChange={e=>setSource(e.target.value)}>
        <option value="any">All sources</option>
        {sources.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <button className="button" onClick={emit}>Apply</button>
    </div>
  );
}