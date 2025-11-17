const express = require('express');
const alumnoRouter = express.Router();
const { getAlumnos, getAlumnoById, postAlumno, putAlumno, deleteAlumno } = require('../controllers/alumno.controller');
const { validatorHandler } = require('../middlewares/validator.handler');
const { paramAlumnoSchema, postAlumnoSchema, putAlumnoSchema } = require('../schemas/alumno.schema');
const { Log, Admin, AdminOCoordinador, AdminOAlumno, AdminCoordinadorOAlumno } = require('../middlewares/verify.handler');

alumnoRouter.use(express.json());
alumnoRouter.use(Log);

alumnoRouter.get('/', AdminOCoordinador(), getAlumnos);

alumnoRouter.get('/:id', validatorHandler(paramAlumnoSchema, 'params'), AdminCoordinadorOAlumno(), getAlumnoById);

alumnoRouter.post('/', Admin(), validatorHandler(postAlumnoSchema, 'body'), postAlumno);

alumnoRouter.put('/:id', validatorHandler(paramAlumnoSchema, 'params'), validatorHandler(putAlumnoSchema, 'body'), AdminOAlumno(), putAlumno);

alumnoRouter.delete('/:id', validatorHandler(paramAlumnoSchema, 'params'), Admin(), deleteAlumno);

module.exports = alumnoRouter;