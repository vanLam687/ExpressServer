const joi = require('joi');

const paramIdSchema = joi.object({
  id: joi.number().integer().min(1).required()
    .messages({
      'any.required': 'El id es obligatorio',
      'number.base': 'El id debe ser un número',
      'number.min': 'El id debe ser mayor o igual a 1'
    }),
});

const postMateriaSchema = joi.object({
  nombre: joi.string().min(3).max(100).required()
    .messages({
      'string.base': 'El nombre debe ser texto',
      'string.min': 'El nombre debe tener al menos {#limit} caracteres',
      'string.max': 'El nombre no puede tener más de {#limit} caracteres',
      'any.required': 'El nombre es obligatorio'
    }),
  id_carrera: joi.number().integer().min(1).required()
  .messages({
    'any.required': 'La carrera es obligatoria',
    'number.base': 'La carrera debe ser un número',
    'number.min': 'La carrera debe ser un número válido'
  }),

  usu_alta: joi.string().min(3).required()
    .messages({
      'any.required': 'El usuario de alta es obligatorio',
      'string.min': 'El usuario de alta debe tener al menos {#limit} caracteres'
    }),
});

const putMateriaSchema = joi.object({
  nombre: joi.string().min(3).max(100)
    .messages({
      'string.base': 'El nombre debe ser texto',
      'string.min': 'El nombre debe tener al menos {#limit} caracteres',
      'string.max': 'El nombre no puede tener más de {#limit} caracteres',
    }),
  id_carrera: joi.number().integer().min(1)
  .messages({
    'number.base': 'La carrera debe ser un número',
    'number.min': 'La carrera debe ser un número válido'
  }),
  usu_modif: joi.string().min(3)
    .messages({
      'string.min': 'El usuario que modifica debe tener al menos {#limit} caracteres',
    }),
});

module.exports = { paramIdSchema, postMateriaSchema, putMateriaSchema};