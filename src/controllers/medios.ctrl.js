
import pool from "../db.js";

import logger from "../config/logger.js";
export const createMedio = (req, res) => {
    const { medioName, url, urlsRss, interes } = req.body;

    pool.query('INSERT INTO medios (medioName, url, urlsrss, interes) VALUES ($1, $2, $3, $4) RETURNING *', [medioName, url, urlsRss, interes], (error, results) => {
        if (error) {
            logger.error('Error al crear el medio:', error);
            console.log(error)
            res.status(500).json({ error: 'Error al crear el medio' });
        } else {
            logger.info('Medio creado exitosamente');
            res.status(201).json(results.rows[0]);
        }
    });
}


export const getMedios = (req, res) => {
    pool.query('SELECT * FROM medios', (error, results) => {
        if (error) {
            logger.error('Error al obtener los medios:', error);
            res.status(500).json({ error: 'Error al obtener los medios' });
        } else {
            logger.info('Medios obtenidos exitosamente');
            res.status(200).json(results.rows);
        }
    }
    );
}

export const editMedio = async (req, res) => {
    const { id } = req.params;
    const { medioName, url, urlsRss, interes } = req.body;

    try {

        const fields = [];
        const values = [];
        let index = 1;

        if (medioName !== undefined) {
            fields.push(`medioname = $${index++}`);
            values.push(medioName);
        }

        if (url !== undefined) {
            fields.push(`url = $${index++}`);
            values.push(url);
        }

        if (urlsRss !== undefined) {
            fields.push(`urlsrss = $${index++}`);
            values.push(urlsRss);
        }

        if (interes !== undefined) {
            fields.push(`interes = $${index++}`);
            values.push(interes);
        }

        if (fields.length === 0) {
            return res.status(400).json({
                error: "No se enviaron campos para actualizar"
            });
        }

        values.push(id);

        const query = `
            UPDATE medios
            SET ${fields.join(", ")}
            WHERE id = $${index}
            RETURNING *
        `;

        const results = await pool.query(query, values);

        if (results.rowCount === 0) {
            logger.warn(`No se encontró el medio con id ${id}`);

            return res.status(404).json({
                error: 'Medio no encontrado'
            });
        }

        logger.info('Medio editado exitosamente');

        return res.status(200).json(results.rows[0]);

    } catch (error) {

        logger.error('Error al editar el medio:', error);

        return res.status(500).json({
            error: 'Error al editar el medio'
        });
    }
};
