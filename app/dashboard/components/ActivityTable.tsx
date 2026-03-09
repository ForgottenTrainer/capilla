interface Activity {
  action: string
  user: string
  date: string
}

interface ActivityTableProps {
  activities: Activity[]
}

// helper simple para "Hace X tiempo"
const timeAgo = (date: string) => {
  const seconds = Math.floor(
    (new Date().getTime() - new Date(date).getTime()) / 1000
  )

  if (seconds < 60) return 'Hace unos segundos'
  if (seconds < 3600) return `Hace ${Math.floor(seconds / 60)} min`
  if (seconds < 86400) return `Hace ${Math.floor(seconds / 3600)} h`

  return `Hace ${Math.floor(seconds / 86400)} días`
}

const ActivityTable = ({ activities }: ActivityTableProps) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">

      {/* Header */}
      <div className="p-4 border-b">
        <h4 className="font-semibold text-slate-700">
          Actividad reciente
        </h4>
      </div>

      <ul className="divide-y">
        {activities.length === 0 && (
          <li className="p-4 text-sm text-slate-400 text-center">
            No hay actividad reciente
          </li>
        )}

        {activities.map((activity, index) => (
          <li
            key={index}
            className="p-4 text-sm hover:bg-slate-50 transition"
          >
            <p className="text-slate-700 leading-snug">
              <span className="font-medium">
                {activity.user}
              </span>{' '}
              {activity.action}
            </p>

            <span className="text-xs text-slate-400">
              {timeAgo(activity.date)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ActivityTable
