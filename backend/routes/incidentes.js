const express = require('express');
const router = express.Router();
const connection = require('../connection');
const {obtenerInc,
    obtenerIncId,
    eliminarIncId,
    patchIncId,
    postInc} = require(`../controllers/controllers-inc`);

//Rutas, usando las funciones importadas desde los controllers.

router.get(`/`, obtenerInc);
router.get(`/:id`, obtenerIncId);
router.delete(`/:id`, eliminarIncId);
router.patch(`/:id`, patchIncId);
router.post(`/`, postInc);


module.exports = router;