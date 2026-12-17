import { Link } from "react-router-dom";
import type { Article } from "../data/types";
import { labelFor } from "../lib/content";
import { Illustration } from "./Illustration";

export function StoryCard({
  article,
  variant,
  level = 2,
}: {
  article: Article;
  variant: "lead" | "grid" | "strip";
  level?: 2 | 3;
}) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <article className={`story story-${variant}`}>
      <Link className="story-link" to={`/article/${article.slug}`}>
        {variant === "grid" ? <Illustration id={article.illustration} label={article.artCaption} /> : null}
        <p className="kicker">
          <span className={`badge ${article.badge === "РАССЛЕДОВАНИЕ" || article.badge === "ЭКСКЛЮЗИВ ПО ФАКСУ" ? "badge-strong" : ""}`}>
            {article.badge}
          </span>
          <span className="rubric-name">{labelFor(article.rubric)}</span>
        </p>
        <Title>{article.title}</Title>
        {variant === "strip" ? <blockquote className="card-quote">{article.pullQuote}</blockquote> : <p className="dek">{article.dek}</p>}
        {variant === "lead" ? <Illustration id={article.illustration} label={article.artCaption} /> : null}
        <p className="meta">
          {variant !== "grid" ? (
            <>
              <span>
                {article.author}, {article.authorRole}
              </span>
              <span className="meta-dot" aria-hidden="true">
                ·
              </span>
            </>
          ) : null}
          <span>{article.dateLabel}</span>
          <span className="meta-dot" aria-hidden="true">
            ·
          </span>
          <span>{article.place}</span>
          <span className="meta-dot" aria-hidden="true">
            ·
          </span>
          <span>{article.readingMinutes} мин</span>
        </p>
      </Link>
    </article>
  );
}
