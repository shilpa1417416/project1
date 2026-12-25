import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart, clearCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Veg.css";

const names = [
  "Tomato", "Broccoli", "Carrot", "Potato", "Onion",
  "Spinach", "Cauliflower", "Cabbage", "Cucumber", "Peas",
  "Eggplant", "Bell Pepper", "Beetroot", "Pumpkin", "Radish"
];

function Veg() {
  const [items, setItems] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    Promise.all(names.map(async (name, i) => {
      const q = new URLSearchParams({
        action: "query", generator: "search",
        gsrsearch: `${name} filetype:bitmap`,
        gsrnamespace: "6", gsrlimit: "1",
        prop: "imageinfo", iiprop: "url",
        iiurlwidth: "500", format: "json", origin: "*"
      });

      let image = "", source = "";
      try {
        const res = await fetch(
          `https://commons.wikimedia.org/w/api.php?${q}`
        );
        const data = await res.json();
        const info = Object.values(data.query?.pages || {})[0]?.imageinfo?.[0];
        image = info?.thumburl || "";
        source = info?.descriptionurl || "";
      } catch {}

      return { id: i + 1, name, image, source, price: 25 + i * 5, quantity: 1 };
    })).then(setItems);
  }, []);

  return (
    <div className="veg-page">
      <ToastContainer position="bottom-center" autoClose={2000} />

      <header className="veg-hero">
        <span>🌿 FRESHMART</span>
        <h1>Fresh Vegetables</h1>
        <p>Farm-fresh goodness delivered to your doorstep.</p>
      </header>

      <div className="veg-heading">
        <h2>Popular Vegetables</h2>
        <button className="clear-btn" onClick={() => {
          dispatch(clearCart());
          toast.info("Cart cleared successfully!");
        }}>
          Clear Cart
        </button>
      </div>

      <div className="veg-grid">
        {items.map(item => (
          <div className="veg-card" key={item.id}>
            {item.image && <img src={item.image} alt={item.name} />}
            <div className="veg-info">
              <h3>{item.name}</h3>
              <p>🌱 Fresh Quality</p>
              <strong>₹{item.price}</strong>
              <button onClick={() => {
                dispatch(addToCart(item));
                toast.success(`${item.name} added to cart!`);
              }}>
                ADD +
              </button>
              {item.source && <a href={item.source}>Photo credit</a>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Veg;