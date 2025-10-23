import React from 'react'
import { useState } from 'react'

export default function AgregarItem(setProduct,peoducts){
    const [visible, setVisible] = useState (false)

    

    const agregarProducto= (e)=>{
        e.preventDefault();
        setProducts([...products,product])
        setProduct({nomnbre:"",descripcion:"",src:null,cantidad:1,id: Date.now()})
    }

    return(
        <div className='flex justify-center'>
            <div className="flex flex-wrap fle-col border justify-center border-gray-500 w-8/12 bg-white m-2 gap-2 rounded">
                <div className='w-full flex p-1'>
                    <div className='flex justify-center w-full'>
                        <p>agregar equipo</p>
                    </div>
                    <div>
                        <button onClick={()=>setVisible(!visible)} className='cursor-pointer'>{visible?"⬆️":"⬇️"}</button>
                    </div>
                </div>

               
                    {visible&&(
                    
                    <form className=' flex flex-col' action="">
                        <label htmlFor="nombre"> nombre: </label>
                        <input 
                        type="text" 
                        placeholder='nombre'
                        id='nombre'
                        />
                    </form>
                )}
             
                           
            </div>
        </div>
    )
}