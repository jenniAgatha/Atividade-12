const express = require("express");
const router = express.Router();
const favoritos = require("../controllers/favoritos.controller");

router.get("/favoritos", favoritos.listarFavoritos);
router.post("/favoritos", favoritos.criarFavorito);
router.delete("/favoritos/:id", favoritos.excluirFavorito);

module.exports = router;
