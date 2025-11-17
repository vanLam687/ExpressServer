const MateriaService = require('../services/materia.service');
const service = new MateriaService();

async function getMaterias(req, res, next) {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getMateriaById(req, res, next) {
  try {
    const id = req.params.id;
    const data = await service.getById(id);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function postMateria(req, res, next) {
  try {
    const nuevo = req.body;
    const data = await service.post(nuevo);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
}

async function putMateria(req, res, next) {
  try {
    const id = req.params.id;
    const cambios = req.body;
    const data = await service.put(id, cambios);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function deleteMateria(req, res, next) {
  try {
    const id = req.params.id;
    const usu_baja = req.body.usu_baja;
    const data = await service.delete(id, usu_baja);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { getMaterias, getMateriaById, postMateria, putMateria, deleteMateria };