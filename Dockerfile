# Використовуємо офіційний образ node:lts
FROM node:lts

# Встановлюємо робочу директорію
WORKDIR /app

# Копіюємо package.json та встановлюємо залежності
COPY package*.json ./
RUN npm install

# Копіюємо решту файлів проекту
COPY . .

# Вказуємо, що додаток слухає порт 3000
EXPOSE 3000

# Команда для запуску (використовуємо nodemon для підтримки volumes)
CMD ["npx", "nodemon", "app.js"]