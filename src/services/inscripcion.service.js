const getConnection = require('../db/mysql');

class InscripcionService {
  async getAll() {
    const connection = await getConnection();
    const query = `select i.id, i.id_alumno, i.id_materia, u.nombre as nombre_alumno, m.nombre as nombre_materia,    
      c.nombre as nombre_carrera, i.f_alta, i.usu_alta, i.f_baja, i.usu_baja, i.f_modif, i.usu_modif from inscripciones i
      join alumnos a on i.id_alumno = a.id          
      join usuarios u on a.id_usuario = u.id        
      join materias m on i.id_materia = m.id        
      join carreras c on m.id_carrera = c.id`;
    const result = await connection.query(query);
    return result;
  }

  async getById(id) {
    const connection = await getConnection();
    const query = `select i.id, i.id_alumno, i.id_materia, i.f_alta, i.usu_alta, i.f_baja, i.usu_baja, 
    i.f_modif, i.usu_modif, a.id_usuario as alumno_usuario_id, m.nombre as materia_nombre from inscripciones i
    join alumnos a on i.id_alumno = a.id
    join materias m on i.id_materia = m.id
    where i.id = ? and i.f_baja is null`;
    const result = await connection.query(query, [id]);
    if (!result[0]) {
      const error = new Error(`No se encontró la inscripción con id ${id}`);
      error.status = 404;
      throw error;
    }
    return result[0];
  }

  async getMateriasIdAlumnos(idMateria) {
      const connection = await getConnection();
      const query = `select u.id as usuario_id, u.nombre as nombre_usuario, u.mail as mail_usuario,
      u.username as username_usuario, a.id as alumno_id, i.f_alta as fecha_inscripcion
      from inscripciones i
      join alumnos a ON i.id_alumno = a.id
      join usuarios u ON a.id_usuario = u.id
      where i.id_materia = ? and i.f_baja is null and a.f_baja is null and u.f_baja is null
      order by u.nombre;`;
      const result = await connection.query(query, [idMateria]);
      return result;
  }

  async getAlumnosIdMaterias(idAlumno) {
    const connection = await getConnection();
    const query = `select m.id as materia_id, m.nombre as nombre_materia, c.id AS carrera_id, c.nombre as nombre_carrera,
    i.f_alta as fecha_inscripcion from inscripciones i
    join materias m on i.id_materia = m.id
    left join carreras c on m.id_carrera = c.id
    where i.id_alumno = ? and i.f_baja is null and m.f_baja is null
    order by m.nombre;`;
    const result = await connection.query(query, [idAlumno]);
    return result;
  }


  async post(inscripcion) {
    const connection = await getConnection();

    const alumno = await connection.query('select id from alumnos where id = ? and f_baja is null', [inscripcion.id_alumno]);
    if (!alumno[0]) {
      const error = new Error(`El alumno con id ${inscripcion.id_alumno} no existe o ha sido dado de baja`);
      error.status = 400;
      throw error;
    }

    const materia = await connection.query('select id from materias where id = ? and f_baja is null', [inscripcion.id_materia]);
    if (!materia[0]) {
      const error = new Error(`La materia con id ${inscripcion.id_materia} no existe o ha sido dada de baja`);
      error.status = 400;
      throw error;
    }

    const existe = await connection.query(`select 1 from inscripciones where id_alumno = ? and id_materia = ? and f_baja is null`,
    [inscripcion.id_alumno, inscripcion.id_materia]);

    if (existe[0]) {
      const error = new Error('La inscripción ya existe en la base de datos');
      error.status = 409;
      throw error;
    }

    const insert = `insert into inscripciones (id_alumno, id_materia, usu_alta) values (?, ?, ?)`;
    const values = [inscripcion.id_alumno, inscripcion.id_materia, inscripcion.usu_alta];
    const result = await connection.query(insert, values);

    return { id: result.insertId, ...inscripcion };
  }

  async delete(id, usu_baja) {
    const connection = await getConnection();
    const fecha = new Date()
    const query = `update inscripciones set f_baja = ?, usu_baja = ? where id = ? and f_baja is null`;
    const result = await connection.query(query, [fecha, usu_baja, id]);
    if (result.affectedRows === 0) {
      const error = new Error(`No se encontró la inscripción con id ${id} o ya estaba dada de baja`);
      error.status = 404;
      throw error;
    }
    return { id, mensaje: 'Inscripción dada de baja' };
  }
}

module.exports = InscripcionService;