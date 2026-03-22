
function Cart({cartItems}){

    return(
        <div>
          <h1>hi from cart</h1>
           <h2>Cart</h2>

      {cartItems.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index}>
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
          </div>
        ))
      )}
        </div>
    )
}
export default Cart;