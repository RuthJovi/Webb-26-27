
function Cart({ cart, removeFromCart }) {

  // Räknar ihop antalet produkter
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  // Räknar ut det totala priset
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  return (
    <div>

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <p>Your cart is empty!</p>

      ) : (

        cart.map(item => (

          <div key={item.id}>

            <p>Product ID: {item.id}</p>

            <p>Name: {item.name}</p>

            <p>Price: ${item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>

            <hr />

          </div>

        ))

      )}

      <h3>Total Items: {totalItems}</h3>

      <h3>Total Price: ${totalPrice}</h3>

    </div>
  )
}

export default Cart
