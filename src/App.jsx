import "./App.css";
import { useState } from "react";
import AboutUs from "./components/AboutUs";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("landing");

  const addToCart = (plant) => {
    const existing = cart.find((item) => item.id === plant.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === plant.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...plant, qty: 1 }]);
    }
  };

  return (
    <div className="container">
      <Navbar cartCount={cart.reduce((t, i) => t + i.qty, 0)} />

      {page === "landing" && (
        <div>
          <h1>Paradise Nursery 🌿</h1>
          <button onClick={() => setPage("home")}>
            Get Started
          </button>
        </div>
      )}

      {page === "home" && <AboutUs />}
      {page === "plants" && <ProductList addToCart={addToCart} />}
      {page === "cart" && (
        <CartItem cart={cart} setCart={setCart} setPage={setPage} />
      )}

      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("plants")}>Plants</button>
      <button onClick={() => setPage("cart")}>Cart</button>
    </div>
  );
}

export default App;