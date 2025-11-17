const joi = require('joi')

const id = joi.number().min(1)
  .messages({
    'any.required': 'El id es obligatorio',
    'number.min': 'El id debe ser mayor o igual a {#limit}'
  })

const nombre = joi.string().min(3).max(100)
  .messages({
    'string.min': 'El nombre debe tener al menos {#limit} caracteres',
    'string.max': 'El nombre no puede tener más de {#limit} caracteres',
  })

const mail = joi.string().email()
  .messages({
    'string.email': 'Debe ser un correo válido'
  })

const username = joi.string().min(3).max(50)
  .messages({
    'string.min': 'El nombre de usaurio debe tener al menos {#limit} caracteres',
    'string.max': 'El nombre de usuario tener más de {#limit} caracteres',
  })

const contrasenia = joi.string().min(6).max(300)
  .messages({
    'string.min': 'La contra debe tener al menos {#limit} caracteres',
    'string.max': 'La contra no puede tener más de {#limit} caracteres',
  })

const id_rol = joi.number().min(1)
  .messages({
    'any.required': 'El rol es obligatorio',
    'number.min': 'El rol debe ser un valor válido',
  })


const usu_alta = joi.string().min(3).required().messages({
  'any.required': 'El usuario de alta es obligatorio',
  'string.min': 'El usuario de alta debe tener al menos {#limit} caracteres'
})

const loginSchema = joi.object({
  username: username.required(),
  contrasenia: contrasenia.required(),
})

const crearUsuarioSchema = joi.object({
  nombre: nombre.required(),
  mail: mail.required(),
  username: username.required(),
  contrasenia: contrasenia.required(),
  id_rol: id_rol.required(),
  usu_alta: usu_alta.required(),
})

module.exports = { loginSchema, crearUsuarioSchema }