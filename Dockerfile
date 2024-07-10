# Используем официальный образ Node.js
FROM node:14

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json для установки зависимостей
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем все файлы проекта в текущую директорию контейнера
COPY . .

# Собираем приложение в production mode
RUN npm run build

# Экспонируем порт 3000, который использует webpack-dev-server
EXPOSE 3000

# Команда для запуска webpack-dev-server в development mode
CMD ["npm", "start"]
