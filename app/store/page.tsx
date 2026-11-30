import FilteredUsers from "@/components/FilteredProducts"




export default async  function store(){

    const res=await fetch('https://dummyjson.com/products')
    const data=await res.json()
   
    
    
    return (
        <main>
            <h2>This is the store</h2>
            <p>This is where all the products will be listed</p>
<FilteredUsers products={data.products}/>
        </main>
    )
}