import { useSearchParams } from "react-router-dom";
import { Seo } from "../components/Seo";
import { StoryCard } from "../components/StoryCard";
import { faxWire, issue, rubrics } from "../data/issue";
import type { RubricId } from "../data/types";
import { articlesByRubric, gridArticles, leadArticle, pluralMaterials, stripArticles } from "../lib/content";

function isRubric(value: string | null): value is RubricId {
  return rubrics.some((rubric) => rubric.id === value && rubric.id !== "all");
}

export function HomePage() {
  const [params] = useSearchParams();
  const requested = params.get("rubric");
  const rubric = isRubric(requested) ? requested : "all";
  const rubricName = rubrics.find((item) => item.id === rubric)?.label ?? "Все материалы";
  const filtered = articlesByRubric(rubric);
  const lead = leadArticle();
  const title =
    rubric === "all"
      ? `${issue.name} — деловое издание о нецифровой экономике Казахстана`
      : `${rubricName} — ${issue.name}`;
  const description =
    rubric === "all"
      ? "Аналоговый бизнес — сатирическое деловое издание. Стартапы, финтех и нал, госуслуги и бумага, рынки и базар. Алматы — Астана."
      : `Рубрика «${rubricName}» в выпуске № ${issue.number} «Аналогового бизнеса».`;

  return (
    <>
      <Seo title={title} description={description} path={rubric === "all" ? "/" : `/?rubric=${rubric}`} />
      {rubric !== "all" ? (
        <section className="section-block">
          <div className="section-head">
            <h1>{rubricName}</h1>
            <p>{pluralMaterials(filtered.length)}</p>
          </div>
          {filtered.length === 0 ? (
            <p className="empty">В этой рубрике пока пусто. Факс молчит.</p>
          ) : (
            <div className="card-grid">
              {filtered.map((article) => (
                <StoryCard key={article.slug} article={article} variant="grid" level={2} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <div className="front">
          <h1 className="sr-only">
            {issue.name} — выпуск № {issue.number}
          </h1>
          <div className="front-top">
            {lead ? (
              <section className="lead-slot" aria-label="Главный материал">
                <div className="section-head">
                  <h2>Главное</h2>
                  <p>Выпуск № {issue.number}</p>
                </div>
                <StoryCard article={lead} variant="lead" level={2} />
              </section>
            ) : null}
            <aside className="wire" aria-label="Лента факсов">
              <div className="section-head">
                <h2>Лента факсов</h2>
                <p>Коротко</p>
              </div>
              <ol>
                {faxWire.map((item) => (
                  <li key={`${item.time}-${item.place}`}>
                    <p className="wire-meta">
                      <time>{item.time}</time>
                      <span>{item.place}</span>
                    </p>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
          <section className="section-block">
            <div className="section-head">
              <h2>В номере</h2>
              <p>{pluralMaterials(gridArticles().length)}</p>
            </div>
            <div className="card-grid">
              {gridArticles().map((article) => (
                <StoryCard key={article.slug} article={article} variant="grid" level={3} />
              ))}
            </div>
          </section>
          <section className="section-block">
            <div className="section-head">
              <h2>Колонка и разговор</h2>
              <p>Мнение · интервью</p>
            </div>
            <div className="strip-grid">
              {stripArticles().map((article) => (
                <StoryCard key={article.slug} article={article} variant="strip" level={3} />
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
