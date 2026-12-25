import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart, clearCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./sweet.css";

const sweets = [
  "Gulab Jamun", "Jalebi", "Rasgulla", "Ras Malai",
  "Besan Laddu", "Motichoor Laddu", "Kaju Katli",
  "Milk Peda", "Chocolate Barfi", "Soan Papdi",
  "Gajar Halwa", "Kheer", "Kulfi", "Shrikhand", "Mysore Pak"
];

function Sweet() {
  const [photos, setPhotos] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    sweets.forEach(async name => {
      const q = new URLSearchParams({
        action: "query", generator: "search",
        gsrsearch: `${name} filetype:bitmap`,
        gsrnamespace: "6", gsrlimit: "1",
        prop: "imageinfo", iiprop: "url",
        iiurlwidth: "500", format: "json", origin: "*"
      });

      try {
        const res = await fetch(`https://commons.wikimedia.org/w/api.php?${q}`);
        const data = await res.json();
        const info = Object.values(data.query?.pages || {})[0]?.imageinfo?.[0];
        if (info) setPhotos(p => ({ ...p, [name]: info }));
      } catch (error) {
        console.error(error);
      }
    });
  }, []);

  return (
    <div className="sweet-page">
      <ToastContainer position="bottom-center" autoClose={2000} />

      <header className="sweet-hero">
        <span>🍊 FRESHMART</span>
        <h1>Delicious Indian Sweets 🍬</h1>
        <p>Order your favourite sweets at your doorstep.</p>
      </header>

      <div className="sweet-heading">
        <h2>Popular Sweets</h2>
        <button className="sweet-clear" onClick={() => {
          dispatch(clearCart());
          toast.info("Cart cleared successfully!");
        }}>
          Clear Cart
        </button>
      </div>

      <div className="sweet-grid">
        {sweets.map((name, i) => {
          const item = {
            id: 300 + i,
            name,
            price: 80 + i * 10,
            quantity: 1,
            image: photos[name]?.thumburl || ""
          };

          return (
            <div className="sweet-card" key={name}>
              {item.image
                ? <img src={item.image} alt={name} />
                : <div className="sweet-placeholder">🍬</div>}

              <div className="sweet-info">
                <h3>{name}</h3>
                <p>⭐ 4.5 · Fresh Sweets</p>

                <div className="sweet-price">
                  <strong>₹{item.price}</strong>
                  <button onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(`${name} added to cart!`);
                  }}>
                    ADD +
                  </button>
                </div>

                {photos[name] && (
                  <a href={photos[name].descriptionurl}>Photo credit</a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Sweet;