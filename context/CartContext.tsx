'use client'

import {createContext,useContext,useReducer} from 'react'


import {CartItem,Product} from '@/types/index'


type CartState={
    items:CartItem[]
}

type CartAction=
    | {type:"ADD_TO_CART",payload:Product}
    | {type:"REMOVE_FROM_CART",payload:number}
    | {type:"UPDATE_QUANTITY",payload:{id:number,quantity:number}}
    | {type:"CLEAR_CART"}



    const initialState:CartState={
        items:[]
    }


    function cartReducer(state:CartState,action:CartAction):CartState{

        switch(action.type){
            case "ADD_TO_CART":{

                const existingItem=state.items.find((item)=>item.id===action.payload.id)


                if(existingItem){
                    return {
                        ...state,items:state.items.map((item)=>item.id===action.payload.id ? {...item,quantity:item.quantity+1}:item)
                    }
                }

                return {
                    ...state,items:[...state.items,{
                        ...action.payload,quantity:1
                    }]
                }

            }

            default : 
            return state
        }

    }
