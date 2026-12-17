import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { issue } from "../data/issue";

export function NotFoundPage() {
  return (
    <div className="article-column missing">
      <Seo
        title={`Страница не найдена — ${issue.name}`}
        description="Такой полосы в выпуске нет."
        path="/404"
      />
      <p className="kicker">Выпуск № {issue.number}</p>
      <h1>Полосы с таким номером нет</h1>
      <p className="dek">Либо факс оборвался, либо адрес набран по памяти. Свежий выпуск лежит на первой полосе.</p>
      <p>
        <Link className="text-link" to="/">
          ← К выпуску
        </Link>
      </p>
    </div>
  );
}
