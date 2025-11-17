const joi = require('joi');

const paramInscripcionSchema = joi.object({
  id: joi.number().min(1).required()
    .messages({
      'any.required': 'El id es obligatorio',
      'number.base': 'El id debe ser un número',
      'number.min': 'El id debe ser mayor o igual a {#limit}'
    })
});

const postInscripcionSchema = joi.object({
  id_alumno: joi.number().min(1).required()
    .messages({
      'any.required': 'El id del alumno es obligatorio',
      'number.base': 'El id del alumno debe ser un número',
      'number.min': 'El id del alumno debe ser mayor o igual a {#limit}'
    }),
  id_materia: joi.number().min(1).required()
    .messages({
      'any.required': 'El id de la materia es obligatorio',
      'number.base': 'El id de la materia debe ser un número',
      'number.min': 'El id de la materia debe ser mayor o igual a {#limit}'
    }),
  usu_alta: joi.string().min(3).required()
    .messages({
      'any.required': 'El usuario de alta es obligatorio',
      'string.min': 'El usuario de alta debe tener al menos {#limit} caracteres'
    })
});

const deleteInscripcionSchema = joi.object({
  usu_baja: joi.string().min(3).required()
    .messages({
      'any.required': 'El usuario de baja es obligatorio',
      'string.min': 'El usuario de baja debe tener al menos {#limit} caracteres'
    })
});

module.exports = { postInscripcionSchema, paramInscripcionSchema, deleteInscripcionSchema};