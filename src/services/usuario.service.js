const getConnection = require('../db/mysql');
const { sign } = require('../utils/jwt');
const bcrypt = require('bcrypt');

class UsuarioService {
  async getAll() {
    const connection = await getConnection();
    const query = 'select id, nombre, mail, username, id_rol from usuarios where f_baja is null';
    const usuarios = await connection.query(query);
    return usuarios;
  }

  async login(data) {
    const connection = await getConnection();

    const query = `select u.id, u.nombre, u.username, u.contrasenia, u.id_rol as rol
      from usuarios u join roles r on u.id_rol = r.id
      where u.username = ? and u.f_baja is null`;
    const result = await connection.query(query, [data.username]);

    if (!result[0]) {
      const error = new Error('Usuario o contraseña incorrectos');
      error.status = 401;
      throw error;
    }
    const usuario = result[0];

    const contraValida = await bcrypt.compare(data.contrasenia, usuario.contrasenia);

    if (!contraValida) {
      const error = new Error('Usuario o contraseña incorrectos');
      error.status = 401;
      throw error;
    }

    const token = sign({
      id: usuario.id,
      nombre: usuario.nombre,
      //me lo toma como string, asi que lo fuerzo a que sea un num
      rol: Number(usuario.rol)
    });

    return {
      login: true,
      token
    };
  }

  async post(nuevoUsuario) {
    const connection = await getConnection();
    const contraHasheada = await bcrypt.hash(nuevoUsuario.contrasenia, 10);
    const insert = `insert into usuarios(nombre, mail, username, contrasenia, id_rol, usu_alta) values (?, ?, ?, ?, ?, ?)`;
    const values = [nuevoUsuario.nombre, nuevoUsuario.mail, nuevoUsuario.username, contraHasheada, nuevoUsuario.id_rol, nuevoUsuario.usu_alta];
    const result = await connection.query(insert, values);
    return { id: result.insertId, ...nuevoUsuario };
  }
}

module.exports = UsuarioService;