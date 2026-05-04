import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Milk", category: "Dairy" },
  { id: 2, name: "Bread", category: "Bakery" },
  { id: 3, name: "Apple", category: "Fruit" },
  { id: 4, name: "Cheese", category: "Dairy" },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  function addToCart(product) {
    setCart((prev) => [...prev, product.name]);
  }

  const filteredProducts =
    category === "All"
      ? initialProducts
      : initialProducts.filter((item) => item.category === category);

  return (
    <div
      style={{
        background: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* 🔴 IMPORTANT: EXACT TEXT FOR TESTS */}
      <button onClick={toggleDarkMode}>
        {darkMode ? "Light" : "Dark"}
      </button>

      <h1>Shopping App</h1>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Dairy">Dairy</option>
        <option value="Bakery">Bakery</option>
        <option value="Fruit">Fruit</option>
      </select>

      <h2>Products</h2>

      {filteredProducts.map((item) => (
        <div key={item.id}>
          <span>
            {item.name} ({item.category})
          </span>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}

      <h2>Cart</h2>

      {cart.map((item, index) => (
        <p key={index} data-testid="cart-item">
          {item} is in your cart.
        </p>
      ))}
    </div>
  );
}