import { useEffect } from "react";

function CardArticle({
  noticias = {
    titulo: "Título de ejemplo",
    resumen:
      "Resumen de ejemplo que puede ser bastante largo y necesita ser truncado para mostrarlo adecuadamente en la tarjeta de noticias.",
    medio: "Clarin",
    interes: "Izquierda",
  },
  lazyLoading = false,
  medioName = "",
}) {
  if (lazyLoading) {
    return (
      <div className="flex flex-col justify-around md:w-[300px] p-4 w-full min-h-[200px] md:h-[400px] bg-gray-800 rounded-2xl border-2 border-gray-700 animate-pulse "></div>
    );
  }

  return (
    <div className="flex flex-col justify-around md:w-[300px] p-4 w-full min-h-[200px] md:h-[400px] bg-gray-800 rounded-2xl border-2 border-gray-700 ">
      <a href={noticias.link || "#"} target="_blank" rel="noopener noreferrer">
        <span title="ir al Articulo" className="text-white text-[20px] hover:underline font-bold">
          {noticias.titulo ? noticias.titulo : "Sin título"}
        </span>
      </a>

      {noticias.resumen && noticias.resumen.length > 0 && (
        <p className="text-gray-400 text-[14px]  ">
          {noticias.resumen.length > 200
            ? `${noticias.resumen.slice(0, 200)}...`
            : noticias.resumen}
        </p>
      )}

      <span className="text-gray-400 text-[14p h-[10%] flex justify-between">
        <b className="text-white">
          {medioName[0] || noticias.medio || "Sin medio"}
        </b>
        <b className="text-white">
          {medioName[1] || noticias.interes || "Sin interés"}
        </b>
      </span>
    </div>
  );
}
//        {--!<p className="text-white">Izquierda</p> ---}

export default CardArticle;
