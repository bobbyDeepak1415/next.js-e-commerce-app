'use client'

import Card from "@/components/Card";
import { useCart } from "@/context/CartContext";
export default function Home() {
const { state,dispatch } = useCart();

  return (
    <div>
<p>Cart items: {state.items.length}</p>
<p>state items: state.items[0]?.quantity</p>
<button
  onClick={() =>
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        id: 1,
        name: 'iPhone',
        price: 1000,
        thumbnail: 'https://dummyimage.com/100'
      }
    })
  }
>
  Add iPhone
</button>
    <h2>Your own app baby...</h2>
    <Card name="coffee" description="
Lorem ipsum dolor sit amet."/>
    <Card name="milk" description="
Lorem ipsum dolor sit amet."/>
    </div>
  );
}
