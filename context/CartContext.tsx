
import { CartItem ,Product} from "@/types"
import { Quantico } from "next/font/google"
import { createContext, ReactNode, useContext, useReducer } from "react"



type CartState={
    items:CartItem[]
}

type CartAction=
| {type:"ADD_TO_CART",payload:Product}
| {type:"REMOVE_FROM_CART",payload:number}
| {type:"UPDATE_CART",payload:{id:number,quantity:number}}
| {type:"CLEAR_CART"}




const initialState:CartState={
    items:[]
}

function cartReducer(state:CartState,action:CartAction):CartState{

    switch(action.type){
        case "ADD_TO_CART" :{

            const existingItem=state.items.map((item)=>item.id===action.payload.id)

            if(existingItem){
                return {
                    ...state,items:state.items.map((item)=>item.id===action.payload.id?{...item,quantity:item.quantity+1}:item)
                }
            }

           return {
            ...state,items:[...state.items,{...action.payload,quantity:1}]
           }
        }

        case "REMOVE_FROM_CART" :{
            return {
                ...state,items:state.items.filter((item)=>item.id!==action.payload)
            }
        }

        case "UPDATE_CART" :{
            return {
                ...state,items:state.items.map((item)=>item.id===action.payload.id?{...item,quantity:action.payload.quantity})
            }
        }

        case 'CLEAR_CART' :{
            return {
                items:[]
            }
        }

        default:{
            return state
        }

    }


}

type CartContextType={
state:CartState,
dispatch:React.Dispatch<CartAction>
}



const CartContext=createContext<CartContextType | undefined>(undefined)


export function CartProvider({children}:{children:ReactNode}){

    const [state,dispatch]=useReducer(cartReducer,initialState)


    return (
        <CartContext.Provider value={{state,dispatch}}>
{children}
        </CartContext.Provider>
    )

}

 export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}