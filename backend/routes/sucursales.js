const express = require('express');
const router = express.Router();
const connection = require('../connection');
const {
    obtenerSuc,
    obtenerSucId,
    postSuc,
    patchSuc,
    eliminarSuc,
    sucursalIncId
} = require('../controllers/controllers-suc');
 
//Rutas utilizando las funciones importadas desde los controllers.
router.get(`/`, obtenerSuc);
router.get(`/:id`, obtenerSucId);
router.post(`/`, postSuc);
router.patch(`/:id`, patchSuc);
router.delete(`/:id`, eliminarSuc);
router.get(`/:id/incidentes`, sucursalIncId);

module.exports = router;