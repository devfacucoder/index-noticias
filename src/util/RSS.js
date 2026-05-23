
import logger from '../config/logger.js';
import Parser from 'rss-parser';


export async function fetchNoticiasRss (medio) {
    const parser = new Parser();
    let noticias = [];
    for (const rssUrl of medio.urlsrss) {
        try {
            const feed = await parser.parseURL(rssUrl);

            const itemsFiltrados = feed.items.map(item => ({
                medio_id: medio.id,
                titulo: item.title,
                link: item.link,
                fecha: item.pubDate || item.date,
                resumen: item.contentSnippet || item.content || '',
            }));

            noticias = noticias.concat(itemsFiltrados);

        }
        catch (error) {
            logger.error(`Error al obtener noticias de ${medio.medioName}:`, error);
        }
    }
    return noticias;
}


export const filtrarNoticiasPorKeywords = (noticias, keywordsArray) => {
    return noticias.filter(noticia => {
        const textoParaBuscar = `${noticia.titulo} ${noticia.resumen}`.toLowerCase();

        return keywordsArray.some(keyword =>
            textoParaBuscar.includes(keyword.toLowerCase())
        );
    });
}