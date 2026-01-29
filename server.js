const path = require('path');
const express = require('express');
const app = express();

// Путь к папке client
app.use(express.static(path.join(__dirname, 'client')));

// Главная страница
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'index.html'));
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(Сервер запущен на порту ${PORT});
});