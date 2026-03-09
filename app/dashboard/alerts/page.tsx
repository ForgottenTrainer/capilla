import Link from "next/link";

const Alerts = () => {
  const alerts = [
    {
      id: 1,
      name: "Stock bajo",
      type: "Inventario",
      status: "Activa",
      createdAt: "2026-02-10",
    },
    {
      id: 2,
      name: "Pago pendiente",
      type: "Finanzas",
      status: "Inactiva",
      createdAt: "2026-02-05",
    },
    {
      id: 3,
      name: "Error de sistema",
      type: "Sistema",
      status: "Activa",
      createdAt: "2026-02-01",
    },
  ]

  return (
    <section className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Alertas creadas
        </h2>
        <Link href='alerts/create-alert' className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition">
          Crear alerta
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
                Nombre
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
                Tipo
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
                Estado
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
                Creada
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {alerts.map((alert) => (
              <tr key={alert.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-800">
                  {alert.name}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {alert.type}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      alert.status === "Activa"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {alert.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {alert.createdAt}
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-sm text-blue-600 hover:underline mr-3">
                    Editar
                  </button>
                  <button className="text-sm text-red-600 hover:underline">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Alerts