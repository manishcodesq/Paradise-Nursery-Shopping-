import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice"; // adjust path if needed

function ProductList() {

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const plants = [
    { id: 1, name: "Aloe Vera", price: 10, category: "Indoor", image: "https://via.placeholder.com/100" },
    { id: 2, name: "Snake Plant", price: 15, category: "Indoor", image: "https://via.placeholder.com/100" },
    { id: 3, name: "Peace Lily", price: 18, category: "Indoor", image: "https://via.placeholder.com/100" },
    { id: 4, name: "Spider Plant", price: 12, category: "Indoor", image: "https://via.placeholder.com/100" },
    { id: 5, name: "ZZ Plant", price: 20, category: "Indoor", image: "https://via.placeholder.com/100" },
    { id: 6, name: "Rubber Plant", price: 22, category: "Indoor", image: "https://via.placeholder.com/100" },

    { id: 7, name: "Rose", price: 12, category: "Outdoor", image: "https://via.placeholder.com/100" },
    { id: 8, name: "Tulip", price: 14, category: "Outdoor", image: "https://via.placeholder.com/100" },
    { id: 9, name: "Sunflower", price: 10, category: "Outdoor", image: "https://via.placeholder.com/100" },
    { id: 10, name: "Hibiscus", price: 16, category: "Outdoor", image: "https://via.placeholder.com/100" },
    { id: 11, name: "Marigold", price: 9, category: "Outdoor", image: "https://via.placeholder.com/100" },
    { id: 12, name: "Lavender", price: 13, category: "Outdoor", image: "https://via.placeholder.com/100" },

    { id: 13, name: "Cactus", price: 8, category: "Succulent", image: "https://via.placeholder.com/100" },
    { id: 14, name: "Succulent Mix", price: 20, category: "Succulent", image: "https://via.placeholder.com/100" },
    { id: 15, name: "Echeveria", price: 11, category: "Succulent", image: "https://via.placeholder.com/100" },
    { id: 16, name: "Jade Plant", price: 14, category: "Succulent", image: "https://via.placeholder.com/100" },
    { id: 17, name: "Haworthia", price: 13, category: "Succulent", image: "https://via.placeholder.com/100" },
    { id: 18, name: "Sedum", price: 10, category: "Succulent", image: "https://via.placeholder.com/100" },
  ];

  const categories = ["Indoor", "Outdoor", "Succulent"];

  const handleAdd = (plant) => {
    dispatch(addToCart(plant));
  };

  const isInCart = (id) => {
    return cart.some((item) => item.id === id);
  };

  return (
    <div>
      <h2>Our Plants 🌱</h2>

      {categories.map((cat) => (
        <div key={cat}>
          <h3>{cat} Plants</h3>

          {plants
            .filter((p) => p.category === cat)
            .map((plant) => (
              <div key={plant.id}>
                <img src={plant.image} alt={plant.name} />
                <h4>{plant.name}</h4>
                <p>₹{plant.price}</p>

                <button
                  onClick={() => handleAdd(plant)}
                  disabled={isInCart(plant.id)}
                >
                  {isInCart(plant.id) ? "Added" : "Add to Cart"}
                </button>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;
