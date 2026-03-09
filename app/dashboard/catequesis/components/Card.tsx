type CardProps = {
  title: string;
  stage: string;
  people: string[];
};

export default function CatequesisCard({ title, stage, people }: CardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-gray-900">
          {title}
        </h3>
        <p className="text-sm text-gray-500">
          {stage}
        </p>
      </div>

      {/* Personas */}
      <div className="mb-4">
        <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
          Catequistas
        </p>

        <div className="flex flex-wrap gap-2">
          {people.map((person, index) => (
            <span
              key={index}
              className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
            >
              {person}
            </span>
          ))}
        </div>
      </div>

      {/* Acción */}
      <button className="w-full rounded-lg border border-blue-600 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors">
        Ver grupo
      </button>
    </div>
  );
}
