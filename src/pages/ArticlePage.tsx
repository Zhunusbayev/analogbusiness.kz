import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArticleArt } from "../components/ArticleArt";
import { Seo } from "../components/Seo";
import { issue } from "../data/issue";
import { FontSizeToggle } from "../font-size";
import { getArticle, labelFor, relatedArticles } from "../lib/content";

export function ArticlePage() {
  const { slug = "" } = useParams();
  const article = getArticle(slug);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [slug]);

  if (!article) {
    return (
      <div className="article-column missing">
        <Seo
          title={`Материал не найден — ${issue.name}`}
          description="Такого материала нет в выпуске. Возможно, факс не дошёл."
          path={`/article/${slug}`}
        />
        <p className="kicker">Выпуск № {issue.number}</p>
        <h1>Этот лист в номер не вошёл</h1>
        <p className="dek">Проверьте ссылку или вернитесь к свежему выпуску. Редакция ничего не удаляет бесшумно: если текста нет, его не писали.</p>
        <p>
          <Link className="text-link" to="/">
            ← К выпуску
          </Link>
        </p>
      </div>
    );
  }

  const related = relatedArticles(article);
  const pageTitle = `${article.title} — ${issue.name}`;

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "true");
      field.style.position = "fixed";
      field.style.left = "-999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
  }

  return (
    <article className="article-column">
      <Seo title={pageTitle} description={article.dek} path={`/article/${article.slug}`} type="article" published={article.date} />
      <p className="print-only">
        {issue.name} · {issue.domain} · Выпуск № {issue.number}
      </p>
      <div className="article-tools no-print">
        <Link className="text-link" to="/">
          ← К выпуску
        </Link>
        <div className="article-tools-right">
          <button type="button" className="copy-link" onClick={copyLink}>
            {copied ? "Ссылка скопирована" : "Скопировать ссылку"}
          </button>
          <FontSizeToggle />
        </div>
      </div>
      <p className="kicker">
        <span className={`badge ${article.badge === "РАССЛЕДОВАНИЕ" || article.badge === "ЭКСКЛЮЗИВ ПО ФАКСУ" ? "badge-strong" : ""}`}>
          {article.badge}
        </span>
        <Link to={`/?rubric=${article.rubric}`}>{labelFor(article.rubric)}</Link>
      </p>
      <h1>{article.title}</h1>
      <p className="standfirst">{article.dek}</p>
      {article.partnerNote ? <p className="partner-note">{article.partnerNote}</p> : null}
      <p className="byline">
        <span>
          {article.author}, {article.authorRole}
        </span>
        <span>
          {article.place} · {article.dateLabel} · {article.readingMinutes} мин чтения
        </span>
      </p>
      <figure>
        <ArticleArt article={article} eager />
        <figcaption>{article.artCaption}</figcaption>
      </figure>
      <div className="prose">
        {article.sections.map((section, index) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={`${section.heading}-${paragraphIndex}`}>{paragraph}</p>
            ))}
            {index === 0 ? (
              <blockquote className="pull">
                <p>{article.pullQuote}</p>
                <footer>
                  {article.author}, {article.authorRole}
                </footer>
              </blockquote>
            ) : null}
          </section>
        ))}
        <p className="end-mark" aria-hidden="true">
          * * *
        </p>
      </div>
      {related.length > 0 ? (
        <aside className="related no-print">
          <h2>Материалы по теме</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <Link to={`/article/${item.slug}`}>
                  <span>{labelFor(item.rubric)}</span>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </article>
  );
}
