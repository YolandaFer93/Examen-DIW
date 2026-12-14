var express = require('express');
var productos = require('../data/jsonStoreSyncCamisetas.js');
var router = express.Router();

/*
 * GET /
 * Página principal. Muestra las camisetas en oferta (HU1).
 */
router.get('/', function(req, res, next) {
  const camisetas = productos.getAll().filter(c => c.oferta);
  res.render('index', { camisetas, titulo: 'Camisetas en oferta' });
});

module.exports = router;