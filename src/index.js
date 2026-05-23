import app from './app.js';
import logger from './config/logger.js';
const PORT = process.env.PORT || 3000;

import pool from './db.js';
import { createTablas } from './util/createTablas.js';
import deleteOldNews from './util/deleteOldNews.js';









async function iniciarServidor() {
  try {
    // 1. Intentamos una consulta simple para verificar la conexión
    // Usar pool.query('SELECT NOW()') es más ligero que pool.connect()
    const res = await pool.query('SELECT NOW()');
    logger.info(`Conexión a BD exitosa. Hora del servidor: ${res.rows[0].now}`);

    // 2. Una vez conectados, creamos o verificamos las tablas
    await createTablas();
    logger.info('Verificación de tablas completada.');

    // 3. Finalmente, arrancamos Express
    app.listen(PORT, () => {
      logger.info(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
    });

  } catch (error) {
    // Si algo falla aquí (BD caída, contraseña mal, etc.), el proceso se detiene
    logger.error('Fallo crítico al iniciar el sistema:', error.message);

    // Opcional: Cerrar el proceso si la BD es vital
    process.exit(1);
  }
}
import cron from "node-cron";
iniciarServidor();
createTablas();
cron.schedule(
    "9 21 * * *",
    async () => {
        console.log("Ejecutando limpieza...");
        await deleteOldNews();
    },
    {
        timezone: "America/Argentina/Buenos_Aires"
    }
);
app.listen(PORT, () => {
  logger.info(`Servidor corriendo en el puerto ${PORT}`);
});