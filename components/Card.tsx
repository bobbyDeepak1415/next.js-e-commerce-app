
type CardProps={
name:string,
description:string
}

export default function Card({name,description}:CardProps){
    return (
        <div className="bg-gray-600 border border-white h-60 w-80">
<h2>Item name:{name}</h2>
<p>Item description:{description}</p>
        </div>
    )
}