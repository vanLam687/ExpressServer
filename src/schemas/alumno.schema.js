const joi = require('joi')

const paramAlumnoSchema = joi.object({
  id: joi.number().min(1).required()
    .messages({
      'any.required': 'El id es obligatorio',
      'number.base': 'El id debe ser un número',
      'number.min': 'El id debe ser mayor a 1'
    })
})

const postAlumnoSchema = joi.object({
  id_usuario: joi.number().min(1).required().messages({
    'any.required': 'El ID de usuario es obligatorio',
    'number.min': 'El ID debe ser mayor que cero',
  }),
  usu_alta: joi.string().min(3).required()
    .messages({
      'any.required': 'El usuario de alta es obligatorio',
      'string.min': 'El usuario de alta debe tener al menos 3 caracteres'
    }),
});

const putAlumnoSchema = joi.object({
  nombre: joi.string().min(3).max(100)
    .messages({
      'string.base': 'El nombre debe ser texto',
      'string.min': 'El nombre debe tener al menos 3 caracteres',
      'string.max': 'El nombre no puede tener más de 100 caracteres',
    }),
  mail: joi.string().email()
    .messages({
      'string.email': 'Debe ser un correo válido',
    }),
  username: joi.string().min(3).max(100)
    .messages({
      'string.min': 'El usuario debe tener al menos 3 caracteres',
      'string.max': 'El usuario no puede tener más de 100 caracteres',
    }),
  contrasenia: joi.string().min(6).max(100)
    .messages({
      'string.min': 'La contraseña debe tener al menos 6 caracteres',
      'string.max': 'La contraseña no puede tener más de 100 caracteres',
    }),
  usu_modif: joi.string().min(3)
    .messages({
      'string.min': 'El usuario que modifica debe tener al menos 3 caracteres',
    }),
})

module.exports = { paramAlumnoSchema, postAlumnoSchema, putAlumnoSchema }