const express = require("express");
const router = express.Router();
const controller = require("../controllers/tarefaController");

router.get("/", controller.listar);
router.post("/", controller.criar);
router.patch("/:id/status", controller.alterarStatus);
router.delete("/:id", controller.remover);

module.exports = router;
