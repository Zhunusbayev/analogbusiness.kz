import { Link } from "react-router-dom";
import { issue } from "../data/issue";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{issue.nameUpper}</p>
          <p className="footer-sub">{issue.subtitle}</p>
          <p className="footer-domain">{issue.domain}</p>
        </div>
        <div>
          <p>
            Выпуск № {issue.number} · {issue.cities}
          </p>
          <p>{issue.circulation}</p>
          <p className="footer-note">Напечатано в браузере. Тираж ограничен пикселями.</p>
        </div>
        <div className="footer-actions">
          <Link to="/redakciya">О редакции</Link>
          <a href="#top">Наверх</a>
        </div>
      </div>
      <div className="wrap footer-disclaimer">
        <p>{issue.disclaimer}</p>
      </div>
    </footer>
  );
}
