import pool from "../db.js";
import logger from "../config/logger.js";

async function deleteOldNews() {
    try {

        const oldNews = await pool.query(`
            DELETE FROM noticias
            WHERE fecha < NOW() - INTERVAL '7 days'
            RETURNING *
        `);

        logger.info(`Noticias eliminadas: ${oldNews.rowCount}`);

    } catch (error) {
        logger.error(error);
    }
}

export default deleteOldNews;