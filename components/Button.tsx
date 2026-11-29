'use client'

export default function Button(){
    return <button className="bg-gray-600 px-2 py-1 mt-1 rounded-md cursor-pointer" onClick={()=>{
                alert("item removed")
            }}>Remove Item</button>
}