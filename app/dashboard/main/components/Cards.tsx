import { Users } from "lucide-react";

interface CardProps {
  data: {
    title: string
    value: number
  }
}

const Cards = ({ data }: CardProps) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm">

      {/* Lado izquierdo */}
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-slate-100">
          <Users className="text-slate-600" size={20} />
        </div>

        <div>
          <p className="text-sm text-slate-500">
            {data.title}
          </p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">
            {data.value}
          </p>
        </div>
      </div>

      {/* Badge decorativo */}
      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
        Activo
      </span>
    </div>
  )
}

export default Cards
