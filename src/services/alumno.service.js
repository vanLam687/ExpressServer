const getConnection = require('../db/mysql')
const bcrypt = require('bcrypt')

class AlumnoService {
  
  async getAll({ all = false } = {}) {
    const connection = await getConnection();
    let query = `select a.id as id_alumno, u.nombre, u.mail, u.username, a.f_alta, a.f_baja from usuarios u 
    join alumnos a on a.id_usuario = u.id WHERE u.id_rol = 3`;
    if (!all) {
      query += ` and u.f_baja is null and a.f_baja is null`;
    }

    const result = await connection.query(query);
    return result;
  }

  async getById(id) {
    const connection = await getConnection()
    const query = `select u.id, u.nombre, u.mail, u.username, a.f_alta from usuarios u 
    join alumnos a on a.id_usuario = u.id 
    where u.id = ? and u.id_rol = 3 and u.f_baja is null and a.f_baja is null`

    const result = await connection.query(query, [id])
    if (!result[0]) {
      const error = new Error(`No se encontró el alumno con id ${id}`)
      error.status = 404
      throw error
    }
    return result[0]
  }

  async post(alumno) {
    const connection = await getConnection();
    const usuarioExistente = await connection.query(`select id, id_rol, f_baja from usuarios where id = ?`, [alumno.id_usuario]);

    if (!usuarioExistente[0]) {
      const error = new Error("El ID de usuario proporcionado no existe.");
      error.status = 400;
      throw error;
    }

    const usuarioData = usuarioExistente[0];

    if (usuarioData.id_rol !== 3) {
      const error = new Error("El usuario especificado no tiene el rol de alumno.");
      error.status = 400;
      throw error;
    }

    const alumnoExist = await connection.query(`select id, f_baja from alumnos where id_usuario = ?`, [alumno.id_usuario]);
    if (alumnoExist[0]) {
      const alumnoData = alumnoExist[0];
      if (alumnoData.f_baja !== null) {
        const update = `update alumnos set f_baja = null, usu_baja = null, f_modif = NOW(), usu_modif = ? where id_usuario = ?`;
        await connection.query(update, [alumno.usu_alta, alumno.id_usuario]);
        return { id_usuario: alumno.id_usuario, mensaje: 'El Alumno ha sido reactivado' };
      } else {
        const error = new Error("Este usuario ya está registrado como alumno y está activo.");
        error.status = 400;
        throw error;
      }
    }

    const insertAlumno = `insert into alumnos(id_usuario, usu_alta, f_alta) values (?, ?, NOW())`;
    await connection.query(insertAlumno, [alumno.id_usuario, alumno.usu_alta]);
    return { id_usuario: alumno.id_usuario, mensaje: 'Alumno registrado.' };
  }

  async put(id, datos) {
    const connection = await getConnection();
    // campos para que tener que recibir si o si un valor y que no quede ningun null
    const campos = []
    const valores = []

    if (datos.nombre) {
      campos.push("nombre = ?")
      valores.push(datos.nombre)
    }
    if (datos.mail) {
      campos.push("mail = ?")
      valores.push(datos.mail)
    }
    if (datos.username) {
      campos.push("username = ?")
      valores.push(datos.username)
    }
    if (datos.contrasenia) {
      const hash = await bcrypt.hash(datos.contrasenia, 10)
      campos.push("contrasenia = ?")
      valores.push(hash)
    }
    if (datos.usu_modif) {
      campos.push("usu_modif = ?")
      valores.push(datos.usu_modif)
    }

    if (campos.length === 0) {
      const error = new Error("No se enviaron los campos necesarios para poder modioficar")
      error.status = 400
      throw error
    }
    const query = `update usuarios set ${campos.join(', ')}, f_modif = NOW() where id = ? and id_rol = 3 and f_baja is null`
    valores.push(id)
    await connection.query(query, valores)
    return { id, ...datos }
  }

  async delete(id, usuario) {
    const connection = await getConnection();
    const fecha = new Date();

    const alumno = await connection.query(`select id from alumnos where id_usuario = ? and f_baja is null`, [id]);

    if (!alumno[0]) {
      const error = new Error(`No se encontró un alumno activo con el id_usuario ${id}`);
      error.status = 404;
      throw error;
    }

    await connection.query(`update alumnos set f_baja = ?, usu_baja = ? where id_usuario = ? and f_baja is null`, [fecha, usuario, id]);

    return { mensaje: 'Alumno dado de baja' };
  }
}

module.exports = AlumnoService