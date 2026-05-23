

import pool from "../db.js";
import { fetchNoticiasRss, filtrarNoticiasPorKeywords } from "../util/RSS.js";
import logger from "../config/logger.js";
export const saveNoticia = async (req, res) => {
    const { keywords } = req.body;
    try {
        const mediosResult = await pool.query('SELECT * FROM medios');
        const medios = mediosResult.rows;
        let todasLasNoticias = [];
        for (const medio of medios) {
            const noticias = await fetchNoticiasRss(medio);

            todasLasNoticias = todasLasNoticias.concat(noticias);
        }
        const noticiasFiltradas = filtrarNoticiasPorKeywords(todasLasNoticias, keywords);

        let noticiasGuardadas = 0;
        let noticiasSkipeadas = 0;

        for (const noticia of noticiasFiltradas) {
            try {
                await pool.query('INSERT INTO noticias (titulo, link, fecha, resumen, medio_id) VALUES ($1, $2, $3, $4, $5)', [noticia.titulo, noticia.link, noticia.fecha, noticia.resumen, noticia.medio_id]);
                noticiasGuardadas++;
            } catch (insertError) {
                // Verificar si es un error de llave duplicada (código 23505 en PostgreSQL)
                if (insertError.code === '23505' && insertError.constraint === 'noticias_link_key') {
                    logger.warn(`Noticia con link duplicado omitida: ${noticia.link}`);
                    noticiasSkipeadas++;
                    // Continuar con la siguiente noticia
                    continue;
                } else {
                    // Si es otro tipo de error, lanzarlo
                    throw insertError;
                }
            }
        }
        res.status(201).json({ 
            message: 'Noticias procesadas',
            noticiasGuardadas,
            noticiasSkipeadas,
            total: noticiasFiltradas.length
        });
    }
    catch (error) {
        logger.error(error);
        res.status(500).json({ error: 'Error al guardar las noticias' });
    }

}
export const getNoticias = async (req, res) => {
    try {
        const { interes, search } = req.query;
        let queryText = 'SELECT * FROM noticias';
        let queryParams = [];

        // CASO 1: Interés Y Búsqueda (El más específico va primero)
        if (interes && search) {
            const mediosResult = await pool.query('SELECT id FROM medios WHERE interes ILIKE $1', [interes]);
            const mediosIdes = mediosResult.rows.map(m => m.id);

            if (mediosIdes.length === 0) return res.status(200).json([]);

            queryText = 'SELECT * FROM noticias WHERE (titulo ILIKE $1 OR resumen ILIKE $1) AND medio_id = ANY($2)';
            queryParams = [`%${search}%`, mediosIdes];
        } 
        
        // CASO 2: Solo Interés
        else if (interes) {
            const mediosResult = await pool.query('SELECT id FROM medios WHERE interes ILIKE $1', [interes]);
            const mediosIdes = mediosResult.rows.map(m => m.id);

            if (mediosIdes.length === 0) return res.status(200).json([]);

            queryText = 'SELECT * FROM noticias WHERE medio_id = ANY($1)';
            queryParams = [mediosIdes];
        } 
        
        // CASO 3: Solo Búsqueda
        else if (search) {
            queryText = 'SELECT * FROM noticias WHERE titulo ILIKE $1 OR resumen ILIKE $1';
            queryParams = [`%${search}%`];
        }

        // Ejecución final (para cualquier caso o ninguno)
        // Agregamos el ORDER BY para que las noticias se vean bien
        const finalQuery = `${queryText} ORDER BY fecha DESC`;
        const noticiasResult = await pool.query(finalQuery, queryParams);
        
        return res.status(200).json(noticiasResult.rows);

    } catch (error) {
        logger.error(error, "Error al obtener las noticias");
        return res.status(500).json({ error: 'Error al obtener las noticias' });
    }
};

