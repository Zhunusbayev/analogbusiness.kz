import type { Article } from "../data/types";
import { Illustration } from "./Illustration";

/** Photo of the article (the same as on its Instagram post), or the drawn illustration if there is none. */
export function ArticleArt({ article, eager = false }: { article: Article; eager?: boolean }) {
  if (!article.photo) {
    return <Illustration id={article.illustration} label={article.artCaption} />;
  }
  return (
    <div className="illustration photo">
      <img
        src={article.photo}
        alt={article.artCaption}
        width={1080}
        height={614}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
