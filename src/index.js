const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('El servidor funciona');
});

const usuarioRouter = require('./routers/usuario.router')
app.use('/api/usuarios', usuarioRouter)

const alumnoRouter = require('./routers/alumno.router')
app.use('/api/alumnos', alumnoRouter)

const materiaRouter = require('./routers/materia.router');
app.use('/api/materias', materiaRouter);

const inscripcionRouter = require('./routers/inscripcion.router');
app.use('/api/inscripciones', inscripcionRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
