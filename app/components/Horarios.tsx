import Image from "next/image"

const Horarios = () => {
  const horarios = [
    {
      evento: 'Misa',
      dia: 'Domingo',
      horario: '7:00 PM - 8:00 PM',
      imagen: 'https://images.unsplash.com/photo-1499097505928-42fd92ac09f1?q=80&w=1984&auto=format&fit=crop'
    },
    {
      evento: 'Confesiones',
      dia: 'Domingo',
      horario: '7:00 PM - 8:00 PM',
      imagen: 'https://images.unsplash.com/photo-1549485455-ce6f0a9da36d?q=80&w=1931&auto=format&fit=crop'
    },
    {
      evento: 'Llama de amor',
      dia: 'Miércoles',
      horario: '5:00 PM - 6:30 PM',
      imagen: 'https://i.pinimg.com/550x/d3/2c/86/d32c8628c6d094c82fb668bc67e28936.jpg'
    },
    {
      evento: 'Hora Santa',
      dia: 'Jueves',
      horario: '6:00 PM - 7:00 PM',
      imagen: 'https://images.unsplash.com/photo-1687459730891-47dfa3217811?w=500&auto=format&fit=crop'
    },
    {
      evento: 'Catequesis',
      dia: 'Sábado',
      horario: '10:00 AM - 12:30 PM',
      imagen: 'https://parroquiasanjosecoruna.com/wp-content/uploads/2019/09/catequesis.jpg?w=640'
    },
  ]

  return (
    <section
      id="horarios"
      className="px-5 lg:px-10 py-20 bg-gradient-to-b from-white via-indigo-50/40 to-white"
    >
      <h1 className="text-center text-5xl lg:text-7xl mb-20 font-bold text-indigo-500">
        Horarios
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {horarios.map((misa, index) => (
          <div
            key={index}
            className="group relative rounded-3xl overflow-hidden bg-white/70 backdrop-blur-md shadow-md hover:shadow-2xl transition-all duration-700 hover:-translate-y-2"
          >
            {/* Imagen */}
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={misa.imagen}
                alt={misa.evento}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
            </div>

            {/* Contenido */}
            <div className="relative px-6 py-6 text-center">
              <h2 className="font-bold text-2xl text-indigo-700 mb-1">
                {misa.evento}
              </h2>

              <p className="text-lg font-semibold text-gray-700">
                {misa.dia}
              </p>

              <p className="mt-2 text-indigo-600 font-medium">
                {misa.horario}
              </p>

              {/* Línea decorativa */}
              <div className="mt-4 mx-auto w-12 h-0.5 bg-indigo-300 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Horarios
