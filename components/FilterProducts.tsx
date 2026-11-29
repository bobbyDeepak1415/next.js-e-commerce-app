'use client'


type ProductsProps={

}

export default async function FilterProducts(){

    const res=await fetch("https://dummyjson.com/products")
    const response=await res.products

    return (
        <div>

        </div>
    )

}