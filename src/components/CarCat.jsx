import Catlog from "./Catlog"
import Carrito from "./carrito"
import AgregarItem from "./agregarItem"

import camara from '../assets/camara.jpg'
import luz from '../assets/luz.webp'
import lente from '../assets/lente.jpg'

import { useState } from "react"

export default function CatCar() {
    const [products, setProducts] = useState( [
        { nombre: "Camara", descripcion: "camara profecional etc.", src: camara, cantidad: 4, id: 1 },
        { nombre: "Luz", descripcion: "camara profecional etc.", src: luz, cantidad: 4, id: 2 },
        { nombre: "Micro", descripcion: "camara profecional etc.", src: camara, cantidad: 4, id: 3 },
        { nombre: "Lente", descripcion: "camara profecional etc.", src: lente, cantidad: 4, id: 4 },
        { nombre: "otro", descripcion: "camara profecional etc.", src: camara, cantidad: 4, id: 5 }
    ])

    const [productsCarr,setProductsCarr]=useState([])

    const agregar = (id)=>{
        const productsCopy=[...products]
        const product = productsCopy.find((p)=>(p.id==id))

        if(product.cantidad<1)
            return
        
        if (productsCarr.length < 1) {
            const productsCarrCopy = [...productsCarr, { ...product, cantidad: 1 }]
            setProductsCarr(productsCarrCopy)

            productsCopy.map((p) => (p.id == id ? p.cantidad = p.cantidad - 1 : p))
            setProducts(productsCopy)
            
        }
        else {
            const productCarr = productsCarr.find((p) => (p.id == id)) 
            const productsCarrCopy= [...productsCarr]
            /*agregar elemento cuando el carrito no esta vacio y ya se tiene un elemento similar (se aumenta cantidad)*/
            if (productCarr) {
                /* resta la cantidad al catalogo*/
                productsCopy.map((p) => (p.id == id ? p.cantidad = p.cantidad - 1 : p))
                setProducts(productsCopy)
                /* resta la cantidad al catalogo*/

                 /*suma la cantidad del carrito*/
                productsCarrCopy.map((p) => (p.id == id ? p.cantidad = p.cantidad + 1 : p))
                setProductsCarr(productsCarrCopy)
                /*suma la cantidad del carrito*/
            }
            else
            {
                /*agregar elemento cuando el carrito no esta vacio y   NO se tiene un elemento similar*/
                /* resta la cantidad al catalogo*/
                productsCopy.map((p) => (p.id == id ? p.cantidad = p.cantidad - 1 : p))
                setProducts(productsCopy)
                /* resta la cantidad al catalogo*/

                /*agrega nuevo elemento al carrito*/
                const productsCarrCopy = [...productsCarr, { ...product, cantidad: 1 }]
                setProductsCarr(productsCarrCopy)
                /*agrega nuevo elemento al carrito*/
            }


        }
    } 
    const eliminar = (id)=>{
        /* saca elemento del carrito*/
        const productsCarrCopy = [...productsCarr]     
        setProductsCarr(productsCarrCopy.filter((p)=>(p.id!=id)))
        /* saca elemento del carrito*/

        /* aumenta elemento en el catalogo*/
        const product = productsCarr.find((p)=> p.id==id) 
        const productsCopy = [...products] 
        productsCopy.map((p)=>(p.id ==id?p.cantidad=p.cantidad+product.cantidad:p))
        setProducts(productsCopy)
        /* aumenta elemento en el catalogo*/
    } 
    return (
        <div className="flex flex- justify-between">
            <AgregarItem/>
            <Catlog products={products} onClick={agregar} />
            <Carrito products={productsCarr} onClick={eliminar} />
        </div>
    )
}