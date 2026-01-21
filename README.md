# Express + MongoDB у Docker Compose

Проект створено для демонстрації контейнеризації Express-додатка та його інтеграції з базою даних MongoDB за допомогою Docker Compose.

## Як запустити
1. Встановіть [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. Склонуйте репозиторій.
3. У папці проекту запустіть команду:
   ```bash
   docker compose up --build

4. Відкрийте http://localhost:3000 у вашому браузері.

## Функціональність
Docker Compose: об'єднує сервіси app (Node.js) та db (MongoDB).

Volumes: налаштовано для синхронізації коду між локальною машиною та контейнером (Hot Reload).

MongoDB Integration: додаток автоматично підключається до бази через змінну MONGODB_URI.