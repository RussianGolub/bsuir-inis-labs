# Портфолио фриланс-разработчика

Требуется Node.js 22 или новее. Выполните `npm ci`, затем `npm run dev`. Для проверки production выполните `npm run build` и `npm start`.

- `/` генерируется при запросе. Статус можно задать переменной `PORTFOLIO_AVAILABILITY`. Время вычисляется на сервере при каждом запросе.
- `/about` генерируется при сборке.

В тегах `lab-02`, `lab-05` и `lab-06` проект запускается через Vite.

## API и MongoDB

Запустите MongoDB на `127.0.0.1:27017`. В отдельном терминале из корня проекта выполните `cd server`, `npm ci`, `npm run seed` и `npm start`. При необходимости скопируйте `server/.env.example` в `server/.env`. Клиент по умолчанию обращается к `http://127.0.0.1:4108`. Адрес можно изменить через `PORTFOLIO_API_URL`.

REST API поддерживает GET и POST для `/api/projects`, а также GET, PATCH и DELETE для `/api/projects/:id`. Примеры запросов находятся в `server/requests.http`.

## Тестирование

Для модульных тестов выполните `npm test`. Для сквозного теста выполните `npx playwright install chromium`, затем `npm run test:e2e`. Playwright самостоятельно поднимает Next.js на порту 3109. При наличии Chrome можно задать `PLAYWRIGHT_CHANNEL=chrome`.
