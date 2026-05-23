import pool from "../db.js";

import logger from "../config/logger.js";

export const createTablasMedios = async () => {
    try {
        await pool.query(` CREATE TABLE IF NOT EXISTS medios (
            id SERIAL PRIMARY KEY,
            medioName VARCHAR(255) NOT NULL,
            url VARCHAR(255) NOT NULL,
            urlsRss TEXT[] NOT NULL,
            interes TEXT NOT NULL
        )`);
        logger.info("Tabla 'medios' creada o ya existe.");
    } catch (error) {
        console.error("Error al crear la tabla 'medios':", error);
    }
};

export const createTablasNoticias = async () => {
    try {
        await pool.query(` CREATE TABLE IF NOT EXISTS noticias (
            id SERIAL PRIMARY KEY,
            titulo VARCHAR(255) NOT NULL,
            link TEXT NOT NULL UNIQUE, -- Agregué UNIQUE para evitar duplicados como hablamos antes
            fecha TIMESTAMP,
            resumen TEXT,
            medio_id INTEGER NOT NULL, -- NOT NULL para que no haya noticias "huérfanas"
            CONSTRAINT fk_medio
                FOREIGN KEY(medio_id) 
                REFERENCES medios(id) 
                ON DELETE CASCADE
        )`);
        logger.info("Tabla 'noticias' creada o ya existe.");
    }
    catch (error) {
        logger.error("Error al crear la tabla 'noticias':", error);
    }
};
export const createTablas = async () => {
    await createTablasMedios();
    await createTablasNoticias();
}