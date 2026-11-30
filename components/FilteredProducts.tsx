
'use client'

type Product={
    id:number,
    title:string,
    price:number
}

export default function FilteredUsers({products}:{products:Product}){
    return (
        <div>
            <ul>

            {products.map((product)=>(
                <li key={product.id}>{product.title}
                <span>${product.price}</span>
                </li>
            ))}
            </ul>
        </div>
    )
}