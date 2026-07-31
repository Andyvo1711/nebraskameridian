import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/types/article";

interface ArchiveListProps {
  articles: Article[];
  emptyMessage?: string;
}

export default function ArchiveList({ articles, emptyMessage }: ArchiveListProps) {
  if (articles.length === 0) {
    return (
      <p className="border-t border-line py-10 font-sans text-sm text-ink-soft">
        {emptyMessage ?? "No articles found."}
      </p>
    );
  }

  return (
    <div className="border-t border-line">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
