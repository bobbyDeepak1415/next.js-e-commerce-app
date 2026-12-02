


import {createContext,useContext,useReducer} from 'react'


import {CartItem,Product} from '@/types/index'

type CartState={
    items:CartItem[]
}

type CartAction=

|{ type:"ADD_TO_CART",payload:Product}
|{ type:"REMOVE_FROM_CART",payload:number}
|{ type:"UPDATE_QUANTITY",payload:{id:number,quantity:number}}
|{ type:"EMPTY_CART",payload:number}


function cartReducer(state:CartState,action:CartAction):CartState{


    switch(action.type){
        case "ADD_TO_CART" :{

        }

        default:{
            return state
        }
    }

}