interface User {
  id: number
  name: string
  email: string
  role_id: number
  active: number
}

interface UsersTableProps {
  users: User[]
}

const roleMap: Record<number, string> = {
  1: 'Admin',
  2: 'Editor',
  3: 'Usuario',
}

const UsersTable = ({ users }: UsersTableProps) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">

      {/* Header */}
      <div className="p-4 border-b">
        <h4 className="font-semibold text-slate-700">
          Usuarios recientes
        </h4>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto px-2">
        <table className="w-full text-sm">
          <thead className="text-slate-600">
            <tr>
              <th className="px-4 py-2 text-left">Nombre</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Rol</th>
              <th className="px-4 py-2 text-left">Estado</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-slate-400"
                >
                  No hay usuarios registrados
                </td>
              </tr>
            )}

            {users.map(user => (
              <tr key={user.id} className="border-t hover:bg-slate-50 transition">
                <td className="px-4 py-2 font-medium text-slate-700">
                  {user.name}
                </td>

                <td className="px-4 py-2 text-slate-600">
                  {user.email}
                </td>

                <td className="px-4 py-2">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                    {roleMap[user.role_id] ?? 'Desconocido'}
                  </span>
                </td>

                <td className="px-4 py-2">
                  {user.active ? (
                    <span className="px-2 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700">
                      Activo
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs rounded-full bg-slate-200 text-slate-600">
                      Inactivo
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UsersTable
