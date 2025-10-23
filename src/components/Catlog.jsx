
export default function Catlog({ products, onClick }) {
  return (
    <div className="flex flex-wrap justify-center items-start gap-4 p-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="
            flex flex-col sm:flex-row items-center sm:items-start
            bg-white shadow-md border border-gray-200 rounded-2xl
            p-4 w-full sm:w-[48%] lg:w-[30%] 
            transition-transform hover:scale-105 hover:shadow-lg
          "
        >
          {/* Imagen */}
          <div className="flex justify-center mb-4 sm:mb-0 sm:mr-4">
            <img
              src={product.src}
              alt={product.nombre}
              className="w-32 h-32 object-cover rounded-xl"
            />
          </div>

          {/* Contenido */}
          <div className="text-center sm:text-left flex flex-col justify-between">
            <h1 className="text-lg font-semibold text-gray-800 mb-2">
              {product.nombre}
            </h1>
            <p className="text-gray-600 text-sm mb-1">{product.descripcion}</p>
            <p className="text-gray-500 text-sm mb-3">
              Cantidad: {product.cantidad}
            </p>
            <button
              onClick={() => onClick(product.id)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition-colors"
            >
              Agregar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
