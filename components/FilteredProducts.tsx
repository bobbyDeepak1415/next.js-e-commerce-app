
'use client'

import { useState } from "react"


type Product={
    id:number,
    title:string,
    price:number
}

export default function FilteredUsers({products}:{products:Product[]}){

const [input,setInput]=useState("")

const currentProducts=products.filter((p)=>p.title.toLocaleLowerCase().includes(input.toLowerCase()))

    return (
        <div>
            <input className="border m-2 rounded-md" type="text" onChange={(e)=>setInput(e.target.value)} value={input}/>
            <ul>

            {currentProducts.map((product:Product)=>(
                <li key={product.id}>{product.title}
                <span className="px-2 text-green-400">${product.price}</span>
                </li>
            ))}
            </ul>
        </div>
    )
}