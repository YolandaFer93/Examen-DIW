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

/*
 * GET /estilos/:estilo
 * Muestra las camisetas de un estilo en cuadrícula (HU2).
 * Calcula los colores que existen en ese estilo para el filtro (HU3).
 * Si el estilo no existe, muestra la página de error 404 (HU9).
 */
router.get('/estilos/:estilo', function(req, res, next) {
  const estilo = req.params.estilo;
  const camisetas = productos.getByEstilo(estilo);
  if (camisetas.length === 0) {
    res.status(404);
    res.render('error', { message: 'Ese estilo no existe', error: { status: 404, stack: '' } });
    return;
  }
  const colores = new Set(camisetas.map(c => c.color));
  res.render('estilo', { camisetas, estilo, colores, titulo: 'Estilo ' + estilo });
});

/*
 * GET /camisetas/:id
 * Ficha de una camiseta (HU4-HU7). Recibe el id por parámetro de ruta.
 * Si la camiseta no existe, muestra la página de error 404 (HU9).
 */
router.get('/camisetas/:id', function(req, res, next) {
  const id = req.params.id;
  const camiseta = productos.getById(id);
  if (camiseta) {
    res.render('camiseta', { camiseta });
  } else {
    res.status(404);
    res.render('error', { message: 'Esa camiseta no existe', error: { status: 404, stack: '' } });
  }
});

/*
 * GET /nosotros
 * Página "Sobre nosotros" con información de la marca (HU8).
 */
router.get('/nosotros', function(req, res, next) {
  res.render('nosotros');
});

module.exports = router;