


export type Product={
  name:string,
  id:number,
  price:number,
  thumbnail:string
}


export type CartItem=Product&{
quantity:number
}


