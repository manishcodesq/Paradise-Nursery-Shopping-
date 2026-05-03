function CartItem({ cart, setCart, setPage }) {

  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].qty += 1;
    setCart(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cart];
    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
      setCart(updated);
    }
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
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
        <div key={index}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>Total: ₹{item.price * item.qty}</p>

          <button onClick={() => increaseQty(index)}>+</button>
          {item.qty}
          <button onClick={() => decreaseQty(index)}>-</button>

          <button onClick={() => removeItem(index)}>Delete</button>
        </div>
      ))}

      <button onClick={() => alert("Coming Soon")}>Checkout</button>

<button onClick={() => setPage("plants")}>
  Continue Shopping
</button>
    </div>
  );
}

export default CartItem;