/*
 * Middleware de autenticación (HU15).
 *
 * Protege las rutas que solo puede usar el administrador (por ejemplo, eliminar camisetas).
 *
 * 1. Cuando el admin inicia sesión en POST /login, se guarda req.session.logged = true.
 * 2. Este middleware se coloca antes de las rutas protegidas y comprueba esa marca.
 *    - Si la sesión está iniciada, llama a next() y la ruta continúa.
 *    - Si no, redirige a /login.
 *
 * Así, aunque alguien conozca la dirección de la acción, no puede usarla sin sesión.
 *
 * Uso: router.post('/ruta-protegida', Auth, function (req, res) { ... });
 */
function Auth(req, res, next) {
    if (req.session && req.session.logged === true) {
      return next();
    }
    res.redirect('/login');
  }
  
  module.exports = Auth;