function CartItem({ cart, setCart, setPage }) {

  const increaseQty = (index) => {
    setCart(prevCart =>
      prevCart.map((item, i) =>
        i === index ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (index) => {
    setCart(prevCart =>
      prevCart.map((item, i) =>
        i === index && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const removeItem = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div>
      <h2>Cart 🛒</h2>
      <h3>Total: ₹{totalAmount}</h3>

      {cart.map((item, index) => (
        <div key={item.id || index}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>Total: ₹{item.price * item.qty}</p>

          <button onClick={() => increaseQty(index)}>+</button>
          <span style={{ margin: "0 10px" }}>{item.qty}</span>
          <button onClick={() => decreaseQty(index)}>-</button>

          <button onClick={() => removeItem(index)}>Delete</button>
        </div>
      ))}

      <br />

      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

      <button onClick={() => setPage("plants")}>
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;
