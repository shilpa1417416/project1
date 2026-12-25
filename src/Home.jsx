import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const foods = [
    { name: "Vegetables", image: "photo-1540420773420-3366772f4999", path: "/veg" },
    { name: "Non-Veg", image: "photo-1604503468506-a8da13d82791", path: "/nonveg" },
    { name: "Desserts", image: "photo-1578985545062-69928b1d9587", path: "/desserts" },
    { name: "Fresh Food", image: "photo-1542838132-92c53300491e", path: "/veg" },
    {
      name: "Sweets",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Besan_Laddoo_Sweets_India.jpg",
      path: "/sweets"
    }
  ];

  return (
    <div className="food-home">
      <section className="food-hero">
        <span>🔥 FRESHMART</span>
        <h1>Hungry? Order Fresh!</h1>
        <p>Delicious food and fresh groceries delivered to your doorstep.</p>
        <a href="#food-list">Explore Food ↓</a>
      </section>

      <h2 id="food-list">Explore Categories</h2>

      <div className="food-grid">
        {foods.map(food => (
          <Link className="food-card" to={food.path} key={food.name}>
            <img
              src={food.image.startsWith("https://")
                ? food.image
                : `https://images.unsplash.com/${food.image}?w=500`}
              alt={food.name}
            />
            <h3>{food.name} →</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;