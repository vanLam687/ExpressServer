const AlumnoService = require('../services/alumno.service')
const service = new AlumnoService()

async function getAlumnos(req, res, next) {
  try {
    const all = req.query.all === 'true';
    const data = await service.getAll({ all });
    res.send(data);
  } catch (error) {
    next(error);
  }
}

async function getAlumnoById(req, res, next) {
  try {
    const id = req.params.id
    const data = await service.getById(id)
    res.send(data)
  } catch (error) {
    next(error)
  }
}

async function postAlumno(req, res, next) {
  try {
    const nuevo = req.body
    const data = await service.post(nuevo)
    res.status(201).send(data)
  } catch (error) {
    next(error)
  }
}

async function putAlumno(req, res, next) {
  try {
    const id = req.params.id
    const cambios = req.body
    const data = await service.put(id, cambios)
    res.send(data)
  } catch (error) {
    next(error)
  }
}

async function deleteAlumno(req, res, next) {
  try {
    const id = req.params.id
    const usuario = req.body.usu_baja
    const data = await service.delete(id, usuario)
    res.send(data)
  } catch (error) {
    next(error)
  }
}

module.exports = { getAlumnos, getAlumnoById, postAlumno, putAlumno, deleteAlumno }