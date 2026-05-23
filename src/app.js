import express from 'express';

const app = express();
import cors from 'cors';
import mediosRouter from './routers/medios.routes.js';
import noticiasRouter from './routers/noticias.routes.js';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes

app.get('/', (req, res) => {
  res.send('¡Hola Mundo! Servidor Express funcionando.');
});
app.use('/api/medios', mediosRouter);
app.use('/api/noticias', noticiasRouter);

// Export the app
export default app;