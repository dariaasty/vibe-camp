# Vibe Camp — Cape Town stories

Публичный сайт: **https://dariaasty.github.io/vibe-camp/**

Заезды: **1–14 февраля** и **14–28 февраля 2027**.

## Публикация

GitHub Pages публикует папку `docs` из ветки `main`. Сайт статический: HTML, CSS, JavaScript и изображения. Нет серверных зависимостей и входа через ChatGPT. Анкета открывается в Google Forms.

## Редактирование

- Тексты, даты, ссылки: `docs/index.html`.
- Оформление и мобильная версия: `docs/style.css`.
- Переключение цены и галерея: `docs/app.js`.
- Логотип и фотографии: `docs/assets/`.

После push в `main` GitHub Pages публикует изменения автоматически.

## Локальное превью

В папке `docs` запустите `python3 -m http.server 8080`, затем откройте http://127.0.0.1:8080.
