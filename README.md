# Аналоговый бизнес

Сатирическое деловое издание [analogbusiness.kz](https://analogbusiness.kz). Статический сайт на Vite, React и TypeScript: главная с рубриками, материалы по адресу `/article/<slug>` и страница редакции `/redakciya`.

Сатирическое издание. Пародия на деловую прессу. Все персонажи, стартапы и мокрые печати вымышлены.

Сайт собирается в папку `dist` и рассчитан на Cloudflare Workers Static Assets (или Cloudflare Pages). Публикация из этого репозитория на хостинг делает владелец домена.

## Локально

```bash
npm install
npm run dev
```

Сборка и проверка типов:

```bash
npm run build
npm run preview
```

`npm run build` запускает `tsc --noEmit` и Vite. После сборки в `dist` лежат оболочка приложения, отдельные HTML-файлы материалов (для заголовка и Open Graph) и `sitemap.xml`.

## Деплой на Cloudflare Workers

Конфигурация — [`wrangler.jsonc`](wrangler.jsonc):

- имя воркера: `analogbusiness`
- статика: `./dist`
- неизвестные пути отдают `index.html` (`not_found_handling: single-page-application`)
- файлы вида `article/<slug>/index.html` открываются без завершающего слэша (`html_handling: drop-trailing-slash`)

```bash
npm run build
npx wrangler deploy
```

Домен `analogbusiness.kz` подключается в панели Cloudflare как custom domain воркера. DNS домена должен обслуживаться Cloudflare. Команда `wrangler deploy` выкладывает уже собранный `dist`; отдельный сервер приложению не нужен.

Тот же каталог можно отдать через Cloudflare Pages: **Build command** `npm run build`, **Output directory** `dist`. Для Pages SPA-маршруты закрывает `not_found_handling` в Wrangler, если деплой идёт через `wrangler pages deploy dist` вместе с этим конфигом. Предпочтительный путь для этого репозитория — Workers Static Assets и `npx wrangler deploy`.

## Как добавить материал

Откройте [`src/data/articles.ts`](src/data/articles.ts) и скопируйте любой объект.

- `slug` — латиница, уникальный, попадает в адрес `/article/<slug>`
- `rubric` — `startups`, `fintech`, `paper`, `markets`, `management` или `interview`
- `badge` — `ЭКСКЛЮЗИВ ПО ФАКСУ`, `НА БУМАГЕ`, `РАССЛЕДОВАНИЕ`, `ИНТЕРВЬЮ` или `МНЕНИЕ`
- `placement` — `lead` (один главный материал номера), `grid` (сетка) или `strip` (нижняя полоса)
- `related` — два существующих `slug`
- `illustration` — один из ключей в `src/components/Illustration.tsx`

Рубрики, тикер и лента факсов лежат в [`src/data/issue.ts`](src/data/issue.ts). Сборка проверяет, что ссылки между материалами не ведут в пустоту.

## Стек

Vite, React, React Router, TypeScript. Шрифты с кириллицей: PT Serif, Playfair Display, PT Sans, IBM Plex Mono (Google Fonts) и системные запасные гарнитуры. Картинки — свои SVG, внешних фото нет.
