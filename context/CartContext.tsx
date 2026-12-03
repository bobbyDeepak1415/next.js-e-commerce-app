


import {createContext,useContext,useReducer} from 'react'


import {CartItem,Product} from '@/types/index'

type CartState={
    items:CartItem[]
}

type CartAction=

|{ type:"ADD_TO_CART",payload:Product}
|{ type:"REMOVE_FROM_CART",payload:number}
|{ type:"UPDATE_QUANTITY",payload:{id:number,quantity:number}}
|{ type:"EMPTY_CART"}


const initialState={
    items:[]
}

function cartReducer(state:CartState,action:CartAction):CartState{


    switch(action.type){
        case "ADD_TO_CART":{


            const existingItem=state.items.find((item)=>item.id===action.payload.id)

            if(existingItem){
                return{
                    ...state,items:state.items.map((item)=>item.id===action.payload.id?{...item,quantity:item.quantity+1}:item)
                }
            }

            return {
                ...state,items:[...state.items,{...action.payload,quantity:1}]
            }
            
        }

        case "REMOVE_FROM_CART":{


            return {
                ...state,items:state.items.filter((item)=>item.id!==action.payload)
            }
        }

        case "UPDATE_QUANTITY":{
            return{
                ...state,items:state.items.map((item)=>item.id===action.payload.id ? {...item,quantity:action.payload.quantity} :item)
            }
        }


        case "EMPTY_CART" :{
            return {

                ...state,items:[]
                
            }
        }
    
        default:{
            return state
        }
    }

}