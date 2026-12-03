
import { CartItem ,Product} from "@/types"



type CartState={
    items:CartItem[]
}

type CartAction=
| {type:"ADD_TO_CART",payload:Product}
| {type:"REMOVE_FROM_CART",payload:number}
| {type:"UPDATE_CART",payload:{id:number,quantity:number}}
| {type:"CLEAR_CART"}


function cartReducer(state:CartState,action:CartAction){

    


}
