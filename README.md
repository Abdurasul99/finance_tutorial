# Finance tutorial

Учебный сайт на английском, русском, корейском и узбекском. Откройте `docs/index.html` локально или включите GitHub Pages в **Settings → Pages → Deploy from a branch → main → /docs**.

Публичная часть содержит интерактивные примеры, квизы и доску с готовым примером. Разбор своих задач требует серверной функции `netlify/functions/tutor.mjs` и переменных окружения на хостинге этой функции. GitHub Pages обслуживает только статические файлы. Ключи в репозитории не хранятся.

## Финал: ИИ-доска (`docs/board.html`)

Страница подготовки к финалу (главы 3, 4, 6, 7, 8 курса: слайды Berk & DeMarzo, Corporate Finance; примеры к гл. 7–8 из Ross 12e, гл. 9–10). Данные курса — `docs/final-course.mjs`: темы, практика, шпаргалка A4, план, а слева чат и справа доска, на которой ИИ рисует объяснение в реальном времени. ИИ работает через функцию `netlify/functions/board.mjs`. Её нужно развернуть на Netlify:

1. В Netlify задайте переменные окружения (scope Functions): `ANTHROPIC_API_KEY` (или `CLODEX_API_KEY` + `CLODEX_TUTOR_MODEL`, или `OPENAI_API_KEY`) и `TUTOR_ACCESS_CODE`.
2. `netlify deploy --prod --dir docs --functions netlify/functions`
3. Впишите адрес функции в `docs/board-config.js`, например `https://ВАШ-САЙТ.netlify.app/.netlify/functions/board`, и запушьте в GitHub.

### ИИ на Vercel (рекомендуется: ответы ИИ идут 15–60 секунд)

`api/board.mjs` — тот же обработчик для Vercel, `vercel.json` даёт ему до 300 секунд.

1. `vercel login`, затем из корня репозитория `vercel --prod`.
2. Переменные (Production): `CLODEX_API_KEY`, `CLODEX_TUTOR_MODEL=gemini-3.8-flash` (точная, быстрая и недорогая модель по тестам), `TUTOR_ACCESS_CODE`.
3. В `docs/board-config.js`: `window.FINANCE_BOARD_ENDPOINT = 'https://<проект>.vercel.app/api/board';`

