const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Сервер работает!");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(Сервер запущен на порту ${PORT});
});