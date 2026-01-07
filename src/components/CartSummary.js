import React from 'react'

const CartSummary = ({cart}) => {
    const total =cart.reduce((sum,price)=> sum+price,0);
  return (
    <div>
        {/* <h3>Items in Cart: {count}</h3> */}
        <h3>Items in Cart: ${total}</h3>
    </div>
  )
}

export default CartSummary