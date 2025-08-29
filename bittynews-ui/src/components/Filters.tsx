import { useState } from "react";
import Container from "./Container";
import bar from "./Filters.module.css";

type Props = { onChange: (p: Record<string, any>) => void; sources?: string[] };

export default function Filters({ onChange, sources = [] }: Props) {
  const [q, setQ] = useState("");
  const [ai, setAi] = useState<"any" | "true" | "false">("any");
  const [source, setSource] = useState("any");

  function emit() {
    onChange({
      q: q || undefined,
      ai: ai === "any" ? undefined : ai === "true",
      source: source === "any" ? undefined : source,
    });
  }

  return (
    <Container>
      <div className={bar.bar}>
        <input
          className={bar.input}
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && emit()}
        />
        <select className={bar.select} value={ai} onChange={(e) => setAi(e.target.value as any)}>
          <option value="any">AI: Any</option>
          <option value="true">AI: Relevant</option>
          <option value="false">AI: Not relevant</option>
        </select>
        <select className={bar.select} value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="any">All sources</option>
          {sources.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button className={bar.button} onClick={emit}>
          Apply
        </button>
      </div>
    </Container>
  );
}
