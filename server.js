const express = require("express");
const app = express();

app.use(express.json());

app.use(require("./routes/reservas.routes"));
app.use(require("./routes/favoritos.routes"));

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
