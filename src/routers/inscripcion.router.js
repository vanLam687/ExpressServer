const express = require('express');
const inscripcionRouter = express.Router();
const { getInscripciones, getInscripcionById, listarMateriasPorAlumno, listarAlumnosPorMateria, postInscripcion, deleteInscripcion } = require('../controllers/inscripcion.controller');
const { validatorHandler } = require('../middlewares/validator.handler');
const { postInscripcionSchema, paramInscripcionSchema, deleteInscripcionSchema } = require('../schemas/inscripcion.schema');
const { Log, AdminOAlumno, AdminOCoordinador, AdminCoordinadorOAlumno } = require('../middlewares/verify.handler');

inscripcionRouter.use(express.json());
inscripcionRouter.use(Log);

inscripcionRouter.get('/', AdminCoordinadorOAlumno(), getInscripciones);

inscripcionRouter.get('/:id', validatorHandler(paramInscripcionSchema, 'params'), AdminCoordinadorOAlumno(), getInscripcionById);

inscripcionRouter.get('/alumnos/:id/materias', validatorHandler(paramInscripcionSchema, 'params'), AdminCoordinadorOAlumno(), listarMateriasPorAlumno);

inscripcionRouter.get('/materias/:id/alumnos', validatorHandler(paramInscripcionSchema, 'params'), AdminOCoordinador(), listarAlumnosPorMateria);

inscripcionRouter.post('/',validatorHandler(postInscripcionSchema, 'body'), AdminOAlumno(), postInscripcion);

inscripcionRouter.delete('/:id', validatorHandler(paramInscripcionSchema, 'params'), validatorHandler(deleteInscripcionSchema, 'body'), AdminOAlumno(), deleteInscripcion);

module.exports = inscripcionRouter;