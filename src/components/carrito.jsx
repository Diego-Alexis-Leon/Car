

export default function Carrito({products,onClick}){
    

        return(
            <div  className="bg-blue-400 fixed bottom-0 left-0 w-full flex gap-4 p-2 overflow-x-auto  shadow-md">
                {products.map((product)=>(
                    <div key={product.id} className="flex items-center gap-2 border rounded-lg p-2 min-w-[150px] bg-white">
                        <p className='text-sm'>{product.nombre} cant: {product.cantidad}</p>
                        <button onClick={()=>onClick(product.id)} className=" m-1 w-5 h-5 flex items-center justify-center rounded-full  active:scale-90 transition-all duration-150 ease-in-out cursor-pointer">
                            X
                        </button>
                    </div>

                ))}
            </div>
        )
}