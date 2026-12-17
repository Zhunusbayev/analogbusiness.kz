import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { issue, rubrics } from "../data/issue";
import { FontSizeToggle } from "../font-size";
import { getArticle } from "../lib/content";
import type { RubricId } from "../data/types";

function isRubric(value: string | null): value is RubricId {
  return rubrics.some((rubric) => rubric.id === value && rubric.id !== "all");
}

export function Header() {
  const location = useLocation();
  const params = useParams();
  const [search] = useSearchParams();
  const article = params.slug ? getArticle(params.slug) : undefined;
  const queryRubric = search.get("rubric");
  const active: RubricId | "all" | undefined =
    location.pathname === "/"
      ? isRubric(queryRubric)
        ? queryRubric
        : "all"
      : article?.rubric;

  return (
    <header className="site-header">
      <div className="wrap masthead">
        <p className="mast-kicker">
          <span>{issue.dateLabel}</span>
          <span>Выпуск № {issue.number}</span>
        </p>
        <p className="mast-domain">{issue.domain}</p>
        <p className="mast-name">
          <Link to="/">{issue.nameUpper}</Link>
        </p>
        <p className="mast-sub">{issue.subtitle}</p>
        <p className="mast-rules">
          <span>{issue.cities}</span>
          <span>{issue.circulation}</span>
        </p>
      </div>
      <div className="sticky-bar">
        <div className="wrap bar-top">
          <Link className="mark" to="/" aria-label="На главную">
            АБ
          </Link>
          <Link className="bar-name" to="/">
            {issue.name}
          </Link>
          <p className="bar-meta">
            № {issue.number}
            <span aria-hidden="true"> · </span>
            <span className="bar-date">{issue.dateLabel}</span>
          </p>
          <Link className="about-link" to="/redakciya">
            <span className="about-long">О редакции</span>
            <span className="about-short">О нас</span>
          </Link>
          <FontSizeToggle compact />
        </div>
        <nav className="rubric-scroller" aria-label="Рубрики">
          <div className="wrap rubric-frame">
          <div className="rubric-row">
            {rubrics.map((rubric) => {
              const to = rubric.id === "all" ? "/" : `/?rubric=${rubric.id}`;
              const current = active === rubric.id;
              return (
                <Link key={rubric.id} to={to} aria-current={current ? "page" : undefined}>
                  {rubric.label}
                </Link>
              );
            })}
          </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
