var express = require('express');
var productos = require('../data/jsonStoreSyncCamisetas.js');
var Auth = require('../middleware/auth');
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

/*
 * GET /login
 * Muestra el formulario de inicio de sesión (HU10).
 */
router.get('/login', function(req, res, next) {
  res.render('login');
});

/*
 * POST /login
 * Procesa el inicio de sesión. Si las credenciales son correctas,
 * marca la sesión como iniciada y vuelve al inicio (HU10).
 * Si fallan, vuelve a mostrar el formulario con un mensaje de error (HU11).
 */
router.post('/login', function(req, res, next) {
  if (productos.validarUsuario(req.body.user, req.body.pass)) {
    req.session.logged = true;
    req.session.user = { name: req.body.user, role: 'admin' };
    res.redirect('/');
  } else {
    res.render('login', { errores: ['Usuario o contraseña incorrectos'] });
  }
});

/*
 * GET /logout
 * Cierra la sesión destruyendo req.session y vuelve al inicio (HU12).
 */
router.get('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});

/*
 * POST /camisetas/:id/eliminar
 * Elimina una camiseta del catálogo y vuelve al inicio (HU13, HU14).
 * Protegida por el middleware Auth: solo un administrador con sesión
 * iniciada puede usarla, aunque otra persona conozca la dirección (HU15).
 */
router.post('/camisetas/:id/eliminar', Auth, function(req, res, next) {
  productos.remove(req.params.id);
  res.redirect('/');
});

module.exports = router;