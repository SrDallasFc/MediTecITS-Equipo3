const express = require("express");
const router = express.Router();


const nuriologoController = require("../controllers/nutriologo_controller");

router.get('/pacientes/:id/evoluacion', nuriologoController.obtenerEvaluacion);
router.post('/evaluacion', nuriologoController.guardarEvaluacion);

module.exports = router;

//hola