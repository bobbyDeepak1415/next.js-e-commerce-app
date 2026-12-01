'use client'

import { createContext,useContext,useReducer,type ReactNode } from 'react'

import {Product,CartItem } from '../types'


type CartState={
    items:CartItem[]
}

type CartAction=
    | {type:"ADD_TO_CART";payload:Product}
    | {type:"REMOVE_FROM_CART";payload:number}
    | {type:"UPDATE_QUANTITY";payload:{id:number;quantity:number}}
    | {type:"CLEAR_CART"}


    const initialState:CartState={
        items:[]
    }


    function cartReducer(state:CartState,action:CartAction):CartState{
switch(action.type){
case "ADD_TO_CART" :{

    const existingItem=state.items.find((item)=>item.id===action.payload.id)
    const existingItems=state.items.find((item)=>item.id===action.payload.id)

}

default :{
    return state
}
}
    }

const CartContext = () => {
  return (
    <div>
      
    </div>
  )
}

export default CartContext


