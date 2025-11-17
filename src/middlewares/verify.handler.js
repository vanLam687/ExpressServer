const { decode } = require('../utils/jwt');

function Log(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const usuario = decode(authHeader);
    req.usuario = usuario;

    next();
  } catch (err) {
    res.status(err.status || 401).json({ mensaje: err.message || 'Token inválido' });
  }
}
function Admin() {
  return (req, res, next) => {
    if (!req.usuario || req.usuario.rol !== 1) {
      return res.status(403).json({ mensaje: 'Acceso solo para administradores' });
    }
    next();
  };
}

function AdminOCoordinador() {
  return (req, res, next) => {
    if (req.usuario.rol !== 1 && req.usuario.rol !== 2) {
      return res.status(403).json({ mensaje: 'Acceso restringido, solo pueden acceder los administradores y coordinadores' });
    }
    next();
  };
}

function AdminOAlumno() {
  return (req, res, next) => {
    const { rol, id } = req.usuario; 
    if (rol !== 1 && id !== parseInt(req.params.id)) {
      return res.status(403).json({ mensaje: 'Acceso restringido, solo puede ingresar un admin o un alumno)' });
    }
    next();
  };
}

function AdminCoordinadorOAlumno() {
  return (req, res, next) => {
    const { rol, id } = req.usuario; 
    if (rol === 1 || rol === 2 || id === parseInt(req.params.id)) {
      next();
    } else {
      return res.status(403).json({ mensaje: 'Acceso restringido, solo pueden ingresar los admin, coordinadores o un alumno autenticado' });
    }
  };
}

module.exports = { Log, Admin, AdminOCoordinador, AdminOAlumno, AdminCoordinadorOAlumno };