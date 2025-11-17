const express = require('express');
const materiaRouter = express.Router();
const {getMaterias, getMateriaById, postMateria, putMateria, deleteMateria} = require('../controllers/materia.controller');
const { validatorHandler } = require('../middlewares/validator.handler');
const {paramIdSchema, postMateriaSchema, putMateriaSchema} = require('../schemas/materia.schema');
const {Log, Admin} = require('../middlewares/verify.handler');

materiaRouter.use(express.json());
materiaRouter.use(Log);

materiaRouter.get('/', getMaterias);

materiaRouter.get('/:id', validatorHandler(paramIdSchema, 'params'), getMateriaById);

materiaRouter.post('/', Admin(), validatorHandler(postMateriaSchema, 'body'), postMateria);

materiaRouter.put('/:id', Admin(), validatorHandler(paramIdSchema, 'params'), validatorHandler(putMateriaSchema, 'body'), putMateria);

materiaRouter.delete('/:id', Admin(), validatorHandler(paramIdSchema, 'params'), deleteMateria);

module.exports = materiaRouter;