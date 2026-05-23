import CardArticle from "./CardArticle";
import { useNoticias } from "../../hooks/useNoticias";
import { mediosContext } from "../../App";
import Seach from "./Seach";
import { useState, useContext, useEffect } from "react";
import Selects from "./Selects";
function Articles() {
  const [search, setSearch] = useState("");
  const mediosData = useContext(mediosContext);
  const [interes, setInteres] = useState(null);
  
  // Siempre llamar a useNoticias (nunca condicional)
  const { noticias, isLoading, error, isFetching } = useNoticias(search, interes);

  const getMedioName = (medioId) => {
    const medio = mediosData?.find((m) => m.id === medioId);
    return [medio?.medioname,medio?.interes];
  };

  useEffect(() => {
    if (mediosData && mediosData.length > 0) {
      setInteres(mediosData[0].interes);
    }
  }, [mediosData]);

  if (error) {
    return (
      <div className="w-full min-h-[600px] flex items-center justify-center">
        <p className="text-lg text-red-500">Error al cargar las noticias</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-2 min-h-[600px]">
      <div className="w-full flex items-center justify-between px-4 py-2">
        <Seach onSearch={setSearch} />
      </div>
      <div className="px-4">
        <Selects onSelectChange={setInteres} selectedInteres={interes} />
      </div>
      <div className="flex flex-col md:flex-wrap md:flex-row items-center px-4 gap-4">
        {isFetching && <p className="text-gray-500">Buscando...</p>}

        {isLoading && noticias.length === 0 ? (
          <>
            <CardArticle lazyLoading={true} />
            <CardArticle lazyLoading={true} />
            <CardArticle lazyLoading={true} />
            <CardArticle lazyLoading={true} />
          </>
        ) : noticias.length > 0 ? (
          noticias.map((noticia) => (
            <CardArticle
              key={noticia.id}
              noticias={noticia}
              medioName={getMedioName(noticia.medio_id)}
            />
          ))
        ) : (
          <p className="text-gray-500">No se encontraron noticias</p>
        )}
      </div>
    </div>
  );
}

export default Articles;
