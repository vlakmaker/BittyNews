import React from "react";
import styles from "./ArticleCard.module.css";

export default function ArticleCard({
  item,
  onOpen,
}: {
  item: {
    id: number;
    source_name: string;
    is_ai_relevant: boolean;
    title: string;
    llm_summary?: string;
    published_at?: string;
    user_saved?: boolean;
    user_marked_interesting?: boolean;
  };
  onOpen: (id: number) => void;
}) {
  return (
    <article className={styles.card} onClick={() => onOpen(item.id)} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen(item.id)}>
      <div className={styles.header}>
        <span className={styles.source}>{item.source_name}</span>
        {item.is_ai_relevant && <span className={styles.badgeAI}>AI</span>}
      </div>

      <h3 className={styles.title}>{item.title}</h3>
      {item.llm_summary && <p className={styles.summary}>{item.llm_summary}</p>}

      <div className={styles.footer}>
        <span className={styles.date}>
          {item.published_at ? new Date(item.published_at).toLocaleString() : "—"}
        </span>
        <span className={styles.tags}>
          {item.user_saved && "Saved"}
          {item.user_saved && item.user_marked_interesting && " • "}
          {item.user_marked_interesting && "Interesting"}
        </span>
      </div>
    </article>
  );
}

/* ---------- Skeleton below ---------- */
export function ArticleCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.header}>
        <div className="shimmer" style={{ width: 100, height: 14, borderRadius: 6 }} />
        <div className="shimmer" style={{ width: 32, height: 16, borderRadius: 999 }} />
      </div>
      <div className="shimmer" style={{ width: "90%", height: 18, borderRadius: 6 }} />
      <div className="shimmer" style={{ width: "75%", height: 18, borderRadius: 6, marginTop: 6 }} />
      <div className="shimmer" style={{ width: "95%", height: 14, borderRadius: 6, marginTop: 10 }} />
      <div className={styles.footer}>
        <div className="shimmer" style={{ width: 120, height: 12, borderRadius: 6 }} />
        <div className="shimmer" style={{ width: 60, height: 12, borderRadius: 6 }} />
      </div>
    </div>
  );
}