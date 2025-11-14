const express = require("express");
const router = express.Router();
const reservas = require("../controllers/reservas.controller");

router.get("/reservas", reservas.listarReservas);
router.post("/reservas", reservas.criarReserva);
router.delete("/reservas/:id", reservas.excluirReserva);

module.exports = router;
