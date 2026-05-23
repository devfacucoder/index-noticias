import { useState, useEffect } from "react";
import { useMedios } from "../../hooks/useMedios";

function ModalEditMedios({ closeModal, dataForEdit }) {
  const { editMedio, isEditing, editError, editSuccess } = useMedios();

  const [bodyForEditMedio, setBodyForEditMedio] = useState({
    medioname: dataForEdit?.medioname || "",
    urlsrss: dataForEdit?.urlsrss || "",
    url: dataForEdit?.url || "",
  });

  useEffect(() => {
    setBodyForEditMedio({
      medioname: dataForEdit?.medioname || "",
      urlsrss: dataForEdit?.urlsrss || "",
      url: dataForEdit?.url || "",
    });
  }, [dataForEdit]);

  useEffect(() => {
    if (editSuccess) {
      closeModal(false);
    }
  }, [editSuccess, closeModal]);

  const handleEditMedio = (e) => {
    e.preventDefault();

    if (!dataForEdit?.id) return;

    editMedio({
      id: dataForEdit.id,
      medioName: bodyForEditMedio.medioname,
      url: bodyForEditMedio.url,
      urlsRss: bodyForEditMedio.urlsrss,
      interes: dataForEdit?.interes || "",
    });
  };



  return (
    <div className="flex items-center justify-center w-screen h-screen fixed z-30 left-0 top-0 bg-black/60">
      <form onSubmit={handleEditMedio} className="flex flex-col gap-2 bg-gray-900 text-white p-5 rounded-xl max-w-2xl w-[90%] max-h-[80vh] overflow-y-auto shadow-2xl border border-gray-700">
        <div className="flex justify-between">
          <h2>Editar Medio</h2>
          <button
            type="button"
            onClick={() => {
              closeModal(false);
            }}
          >
            X
          </button>
        </div>
        <div>
          <label className="block">Nombre del Medio</label>
          <input
            value={bodyForEditMedio.medioname}
            onChange={(e) =>
              setBodyForEditMedio((prev) => ({ ...prev, medioname: e.target.value }))
            }
            type="text"
            className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          />
        </div>
        <div>
          <label className="block">URL RSS</label>
          <input
            value={bodyForEditMedio.urlsrss}
            onChange={(e) =>
              setBodyForEditMedio((prev) => ({ ...prev, urlsrss: e.target.value }))
            }
            type="text"
            className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          />
        </div>
        <div>
          <label className="block">URL del Medio</label>
          <input
            value={bodyForEditMedio.url}
            onChange={(e) =>
              setBodyForEditMedio((prev) => ({ ...prev, url: e.target.value }))
            }
            type="text"
            className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          />
        </div>
        {editError && (
          <p className="text-red-500">Error al editar el medio. Intenta de nuevo.</p>
        )}
        <button
          type="submit"
          disabled={isEditing}
          className="w-[30%] mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition disabled:opacity-50"
        >
          {isEditing ? "Guardando..." : "Guardar Cambios"}
        </button>
      </form>
    </div>
  );
}

export default ModalEditMedios;
