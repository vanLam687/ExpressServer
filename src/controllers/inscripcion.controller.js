const InscripcionService = require('../services/inscripcion.service');
const service = new InscripcionService();

async function getInscripciones(req, res, next) {
  try {
    const data = await service.getAll();
    res.send(data);
  } catch (error) {
    next(error);
  }
}

async function getInscripcionById(req, res, next) {
  try {
    const id = req.params.id;
    const data = await service.getById(id);
    res.send(data);
  } catch (error) {
    next(error);
  }
}

async function listarAlumnosPorMateria(req, res, next) {
  try {
    const idMateria = parseInt(req.params.id);
    const alumnos = await service.getMateriasIdAlumnos(idMateria); 
    res.json(alumnos);
  } catch (error) {
    next(error);
  }
}

async function listarMateriasPorAlumno(req, res, next) {
  try {
    const idAlumno = parseInt(req.params.id);
    const materias = await service.getAlumnosIdMaterias(idAlumno);
    res.json(materias);
  } catch (error) {
    next(error);
  }
}

async function postInscripcion(req, res, next) {
  try {
    const nuevo = req.body;
    const data = await service.post(nuevo);
    res.status(201).send(data);
  } catch (error) {
    next(error);
  }
}

async function deleteInscripcion(req, res, next) {
  try {
    const id = req.params.id;
    const usu_baja = req.body.usu_baja;
    const data = await service.delete(id, usu_baja);
    res.send(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { getInscripciones, getInscripcionById, postInscripcion, deleteInscripcion, listarAlumnosPorMateria, listarMateriasPorAlumno };