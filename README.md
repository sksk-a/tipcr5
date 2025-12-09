# Контрольная работа №5 - Express.js  
## Вариант 33. Лента событий

Проект представляет из себя простое backend-приложение на Express.js с API для работы с лентой событий и небольшим фронтендом.

### Функционал

- Лента событий (в памяти) с полями:
  - `id`
  - `title`
  - `description`
  - `type` (`study`, `work`, `personal`)
  - `date`
  - `important`
  - `createdAt`
- Фильтрация по:
  - тексту (`search` — поиск по названию/описанию)
  - типу события (`type`)
  - важности (`important=true`)
- CRUD-операции:
  - `GET /api/events` — список событий с поддержкой query-параметров
  - `GET /api/events/:id` — событие по id
  - `POST /api/events` — создание события (используется middleware `validateEvent`)
  - `PUT /api/events/:id` — обновление события
  - `DELETE /api/events/:id` — удаление события

## Технологии

- Node.js
- Express.js
- Собственные middleware:
  - `logger` — выводит метод, URL и query-параметры
  - `validateEvent` — валидирует тело запроса
- Раздача статических файлов через `express.static('public')`

### Установка и запуск

```bash
git clone https://github.com/sksk-a/tipcr5
cd event-feed
npm install
npm run dev
# или
npm start
