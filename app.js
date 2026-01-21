const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mydatabase';

// Підключення до MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Встановлено з’єднання з MongoDB'))
  .catch(err => console.error('❌ Помилка підключення до MongoDB:', err));

app.get('/', (req, res) => {
  res.send('<h1>Привіт з оновленого Docker!🚀');
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});