function Navbar({ cartCount }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between" }}>
      <h2>🌿 Paradise Nursery</h2>
      <div>
        Home | Plants | Cart 🛒 ({cartCount})
      </div>
    </nav>
  );
}

export default Navbar;