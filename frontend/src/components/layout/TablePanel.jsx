import { useState, useRef, useEffect } from "react";
import { useMedios } from "../../hooks/useMedios";

function TextPopup({ text, onClose }) {
  const popupRef = useRef();

  useEffect(() => {
    function handleClickOutside(e) {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div
        ref={popupRef}
        className="bg-gray-900 text-white p-5 rounded-xl max-w-2xl w-[90%] max-h-[80vh] overflow-y-auto shadow-2xl border border-gray-700"
      >
        <p className="break-words whitespace-pre-wrap">{text}</p>
      </div>
    </div>
  );
}

function CellText({ text }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="truncate max-w-[250px] text-left hover:text-blue-400 transition block"
      >
        {text}
      </button>

      {open && (
        <TextPopup
          text={text}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function ItemTable({ medio, openModal, selecterMedio }) {
  return (
    <tr className="border-b border-gray-700 hover:bg-gray-800 transition">
      <td className="px-4 py-3 font-medium">
        <CellText text={medio.medioname} />
      </td>

      <td className="px-4 py-3">
        <CellText text={medio.urlsrss} />
      </td>

      <td className="px-4 py-3">
        <CellText text={medio.url} />
      </td>

      <td className="px-4 py-3">
        <div className="flex gap-2">
          <button 
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
            onClick={() => {
              selecterMedio(medio);
              openModal(true);
            }}
          >
            Editar
          </button>

          <button className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg transition">
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  );
}
import ModalEditMedios from "../forms/ModalEditMedios";
function TablaPanel() {
  const { medios } = useMedios();
  const [showModalEdit, setShowModalEdit] = useState(false);
  const [medioSelectForEdit, setMedioSelectForEdit] = useState(null);


  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-700">
      <table className="w-full min-w-[900px] bg-gray-900 text-white">
        <thead className="bg-gray-800">
          <tr>
            <th className="text-left px-4 py-3">Nombre Medio</th>
            <th className="text-left px-4 py-3">Url RSS</th>
            <th className="text-left px-4 py-3">Url Página</th>
            <th className="text-left px-4 py-3">Opciones</th>
          </tr>
        </thead>
        {
          showModalEdit && <ModalEditMedios dataForEdit={medioSelectForEdit} closeModal={setShowModalEdit} />
        }
        <tbody>
          {medios.map((medio) => (
            <ItemTable key={medio.id} selecterMedio={setMedioSelectForEdit} openModal={setShowModalEdit} medio={medio} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPanel;