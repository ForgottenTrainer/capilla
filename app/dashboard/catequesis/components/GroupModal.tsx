type ModalProps = {
  onClose: () => void;
};

export function CreateGroupModal({ onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Fondo oscuro */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Contenido */}
      <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Crear grupo de catequesis
        </h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nombre del grupo
            </label>
            <input
              type="text"
              placeholder="Ej. San Juan"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Etapa
            </label>
            <select className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-pink-500 focus:outline-none">
              <option>Primera Comunión</option>
              <option>Confirmación</option>
              <option>Pre-catequesis</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Catequista
            </label>
            <input
              type="text"
              placeholder="Nombre del catequista"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-pink-500 focus:outline-none"
            />
          </div>

          {/* Acciones */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700"
            >
              Crear grupo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
