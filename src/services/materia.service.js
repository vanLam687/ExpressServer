const getConnection = require('../db/mysql');

class MateriaService {

  async getAll() {
    const connection = await getConnection();
    const query = `select m.id, m.nombre, m.id_carrera, c.nombre as carrera, m.f_alta, m.usu_alta, 
    m.f_baja, m.usu_baja, m.f_modif, m.usu_modif from materias m join carreras c on m.id_carrera = c.id`;

    return await connection.query(query);
  }

  async getById(id) {
    const connection = await getConnection();
    const query = `select m.id, m.nombre, m.id_carrera, c.nombre as carrera, m.f_alta, m.usu_alta, 
    m.f_baja, m.usu_baja, m.f_modif, m.usu_modif from materias m
    join carreras c on m.id_carrera = c.id where m.id = ? and m.f_baja is null`;
    const result = await connection.query(query, [id]);
    if (!result[0]) {
        const error = new Error(`No se encontró la materia con id ${id}`);
        error.status = 404;
        throw error;
    }
    return result[0];
  }

  async post(materia) {
    const connection = await getConnection();
    const query = `insert into materias (nombre, id_carrera, usu_alta) values (?, ?, ?)`;
    const values = [materia.nombre, materia.id_carrera, materia.usu_alta];
    const result = await connection.query(query, values);
    return { id: result.insertId, ...materia };
  }


  async put(id, datos) {
    const connection = await getConnection();
    const campos = [];
    const valores = [];

    if (datos.nombre) {
      campos.push("nombre = ?");
      valores.push(datos.nombre);
    }
    if (datos.id_carrera) {
    campos.push("id_carrera = ?");
    valores.push(datos.id_carrera);
    }

    if (datos.usu_modif) {
      campos.push("usu_modif = ?");
      valores.push(datos.usu_modif);
    }

    if (campos.length === 0) {
      const error = new Error("No se enviaron los campos requeridosa para modificar");
      error.status = 400;
      throw error;
    }

    campos.push("f_modif = now()");

    const query = `update materias set ${campos.join(', ')} where id = ? and f_baja is null`;
    valores.push(id);

    const result = await connection.query(query, valores);

    if (result.affectedRows === 0) {
      const error = new Error(`No se encontró la materia con id ${id} activa`);
      error.status = 404;
      throw error;
    }

    return { id, ...datos };
  }

  async delete(id, usu_baja) {
    const connection = await getConnection();
    const fecha = new Date()

    const query = `update materias set f_baja = ?, usu_baja = ? where id = ? and f_baja is null`;

    const result = await connection.query(query, [fecha, usu_baja, id]);

    if (result.affectedRows === 0) {
      const error = new Error(`No se encontró la materia con id ${id} quwe este activa`);
      error.status = 404;
      throw error;
    }
    return { id, mensaje: 'La materia ha sido dada de baja' };
  }
}

module.exports = MateriaService;