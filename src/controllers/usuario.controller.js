const UsuarioService = require('../services/usuario.service')
const service = new UsuarioService()

async function login(req, res, next) {
  try {
    const data = await service.login(req.body)
    res.send(data)
  } catch (error) {
    next(error)
  }
}

async function crearUsuario(req, res, next) {
  try {
    const nuevo = req.body
    const data = await service.post(nuevo)
    res.status(201).send(data)
  } catch (error) {
    next(error)
  }
}

async function listarUsuarios(req, res, next) {
  try {
    const usuarios = await service.getAll()
    res.json(usuarios)
  } catch (error) {
    next(error)
  }
}

module.exports = { login, crearUsuario, listarUsuarios }