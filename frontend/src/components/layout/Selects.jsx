import { useMedios } from "../../hooks/useMedios";
import { useContext } from "react";
import { mediosContext } from "../../App";

function Selects({ onSelectChange, selectedInteres }) {
  const mediosData = useContext(mediosContext);
  
  // Deduplicar intereses únicos
  const interesesUnicos = Array.isArray(mediosData)
    ? [...new Set(mediosData.map((medio) => medio.interes))]
    : [];

  const handleSelectChange = (value) => {
    onSelectChange(value);
  };

  if (!mediosData || mediosData.length === 0) {
    return <div className="text-white">No hay medios disponibles</div>;
  }

  return (
    <div className="flex flex-wrap gap-2 w-full justify-center text-white">
      {interesesUnicos.map((interes) => (
        <button
          key={interes}
          onClick={() => handleSelectChange(interes)}
          className={`px-4 py-2 cursor-pointer rounded  border-[1px] border-gray-300 ${
            selectedInteres === interes ? "bg-blue-500" : "bg-gray-900 "
          }`}
        >
          {interes}
        </button>
      ))}
    </div>
  );
}

export default Selects;
