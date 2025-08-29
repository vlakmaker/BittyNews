import React from "react";
import g from "./ArticleGrid.module.css";
import ArticleCard, { ArticleCardSkeleton } from "./ArticleCard";

export default function ArticleGrid({
  items,
  loading,
  onOpen,
}: {
  items: any[];
  loading: boolean;
  onOpen: (id: number) => void;
}) {
  return (
    <div className={g.grid} aria-busy={loading}>
      {loading
        ? Array.from({ length: 9 }).map((_, i) => <ArticleCardSkeleton key={i} />)
        : items.map((it) => (
            <ArticleCard key={it.id} item={it} onOpen={onOpen} />
          ))}
    </div>
  );
}