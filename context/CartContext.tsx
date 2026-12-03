
import { CartItem ,Product} from "@/types"
import { Quantico } from "next/font/google"
import { createContext } from "react"



type CartState={
    items:CartItem[]
}

type CartAction=
| {type:"ADD_TO_CART",payload:Product}
| {type:"REMOVE_FROM_CART",payload:number}
| {type:"UPDATE_CART",payload:{id:number,quantity:number}}
| {type:"CLEAR_CART"}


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



const CartContext=createContext<>(undefined)