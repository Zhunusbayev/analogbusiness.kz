import { useState, type FormEvent } from "react";
import { Seo } from "../components/Seo";
import { issue } from "../data/issue";

export function AboutPage() {
  const [ticket, setTicket] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const text = String(data.get("text") ?? "").trim();
    if (!name || !text) return;
    const serial = String(1000 + (Date.now() % 8000)).padStart(4, "0");
    setTicket(`14-${serial}`);
    form.reset();
  }

  return (
    <div className="article-column about-page">
      <Seo
        title={`О редакции — ${issue.name}`}
        description={`${issue.disclaimer} Выпуск № ${issue.number}, ${issue.cities}.`}
        path="/redakciya"
      />
      <p className="kicker">
        <span className="badge">НА БУМАГЕ</span>
        <span className="rubric-name">Редакция</span>
      </p>
      <h1>О редакции</h1>
      <p className="standfirst">
        «{issue.name}» выходит, когда в бухгалтерии свободен принтер. Точный адрес зависит от того, где сегодня ставят печать: утром это может быть Алматы, после обеда — Астана.
      </p>
      <div className="disclaimer-box">
        <p>{issue.disclaimer}</p>
      </div>
      <div className="prose">
        <section>
          <h2>Что мы делаем вид, что покрываем</h2>
          <p>
            Мы пишем о стартапах, которые можно потрогать, о платежах, которые передают из рук в руки, о справках, которые подтверждают отсутствие справки, и о решениях, которые созревают после обеда. Тон — деловой. Предмет — нарочно нецифровой. Если текст на секунду похож на настоящую газету, значит, вёрстка попала.
          </p>
          <p>
            Это пародия на деловую прессу, а не сводка и не совет. Персонажи, конторы, раунды, контейнеры с номерами и мастерские из наших текстов вымышлены. Живые города, базары и привычка пить чай перед подписью существуют отдельно от нас и в нашем разрешении не нуждаются.
          </p>
        </section>
        <section>
          <h2>Как устроен выпуск</h2>
          <p>
            В номере один главный материал, лента факсов, сетка и полоса «колонка и разговор». Тираж объявлен честно: один экземпляр, на принтере в бухгалтерии. Если принтер занят закрывающими, сайт подождёт. Сайт и есть этот экземпляр.
          </p>
          <p>
            Штат небольшой и тоже вымышленный: обозреватели, один интервьюер, колумнист, дежурный по входящим и человек, который помнит, где лежит тетрадь. Главный редактор иногда сам относит лист, если курьер «отошёл до обеда».
          </p>
        </section>
        <section>
          <h2>Прислать новость по факсу</h2>
          <p>
            Электронной почты у редакции нет: почту кто-нибудь обязательно автоматизирует. Есть входящий лоток. Напишите, из какого вы города и что произошло такого, что без бумаги уже не объясняется. Мы не обещаем ответ. Если история годная, дежурный посмотрит после обеда. Если нет — лист пойдёт на черновики, это тоже участь достойная.
          </p>
          <p>Условная линия, чтобы было куда не звонить: +7 (727) 000-00-14. Аппарат принимает тональные сигналы, вздохи и одностраничные письма.</p>
        </section>
      </div>
      {ticket ? (
        <div className="fax-receipt" role="status">
          <p className="fax-kicker">Факс принят</p>
          <p>
            Входящий № <strong>{ticket}</strong>
          </p>
          <p>Дежурный редактор посмотрит после обеда. Пока можно вернуться к номеру: бумага никуда не денется, в отличие от настроения.</p>
          <button type="button" className="copy-link" onClick={() => setTicket(null)}>
            Отправить ещё один факс
          </button>
        </div>
      ) : (
        <form className="fax-form no-print" onSubmit={onSubmit}>
          <label>
            Имя
            <input name="name" autoComplete="name" required maxLength={80} placeholder="Как к вам обратиться" />
          </label>
          <label>
            Город
            <input name="city" autoComplete="address-level2" maxLength={80} placeholder="Алматы, Астана, Шымкент…" />
          </label>
          <label>
            Текст факса
            <textarea name="text" required maxLength={1200} rows={6} placeholder="Одна страница. Если не влезает — это уже не факс, а приложение." />
          </label>
          <button type="submit" className="submit-fax">
            Отправить на факс
          </button>
        </form>
      )}
    </div>
  );
}
