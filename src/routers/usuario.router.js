const express = require('express');
const {login, crearUsuario, listarUsuarios } = require('../controllers/usuario.controller');
const { validatorHandler } = require('../middlewares/validator.handler');
const { loginSchema, crearUsuarioSchema } = require('../schemas/usuario.schema');
const { Log, Admin } = require('../middlewares/verify.handler');

const usuarioRouter = express.Router();

usuarioRouter.use(express.json());

usuarioRouter.post('/login', validatorHandler(loginSchema, 'body'), login);

usuarioRouter.post('/', Log, Admin(), validatorHandler(crearUsuarioSchema, 'body'), crearUsuario);

usuarioRouter.get('/', Log, Admin(), listarUsuarios);

module.exports = usuarioRouter;