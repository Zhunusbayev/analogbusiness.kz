import { ticker } from "../data/issue";

function Items({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {ticker.map((item) => (
        <li key={item.name}>
          <span className="ticker-name">{item.name}</span>
          <span className="ticker-value">{item.value}</span>
          {item.change ? <span className="ticker-change">{item.change}</span> : null}
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  return (
    <div className="ticker" role="region" aria-label="Сводка индикаторов">
      <div className="ticker-track">
        <Items />
        <Items hidden />
      </div>
    </div>
  );
}
