import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart, clearCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./NonVeg.css";

const names = [
  "Fresh Chicken", "Chicken Drumsticks", "Fresh Fish",
  "Fresh Prawns", "Chicken Wings", "Chicken Breast",
  "Chicken Tikka", "Chicken Biryani", "Chicken Nuggets",
  "Fish Fry", "Prawn Curry", "Mutton Curry",
  "Boiled Eggs", "Egg Curry", "Chicken Kebab"
];

function NonVeg() {
  const dispatch = useDispatch();
  const [photos, setPhotos] = useState({});

  useEffect(() => {
    names.forEach(async name => {
      const params = new URLSearchParams({
        action: "query", generator: "search",
        gsrsearch: `${name} filetype:bitmap`,
        gsrnamespace: "6", gsrlimit: "1",
        prop: "imageinfo", iiprop: "url",
        iiurlwidth: "500", format: "json", origin: "*"
      });

      try {
        const res = await fetch(
          `https://commons.wikimedia.org/w/api.php?${params}`
        );
        const data = await res.json();
        const info = Object.values(data.query?.pages || {})[0]?.imageinfo?.[0];
        if (info) setPhotos(p => ({ ...p, [name]: info }));
      } catch {
        // Photo unavailable
      }
    });
  }, []);

  return (
    <div className="nv-page">
      <ToastContainer position="bottom-center" autoClose={2000} />

      <header className="nv-hero">
        <span>🍊 FRESHMART</span>
        <h1>Non-Veg Specials 🍗</h1>
        <p>Fresh meat, seafood and delicious meals delivered to you.</p>
      </header>

      <div className="nv-heading">
        <h2>Popular Non-Veg Items</h2>
        <button className="nv-clear" onClick={() => {
          dispatch(clearCart());
          toast.info("Cart cleared!");
        }}>
          Clear Cart
        </button>
      </div>

      <div className="nv-grid">
        {names.map((name, i) => {
          const item = {
            id: 200 + i,
            name,
            price: 145 + i * 15,
            quantity: 1,
            image: photos[name]?.thumburl || ""
          };

          return (
            <article className="nv-card" key={name}>
              {item.image
                ? <img src={item.image} alt={name} />
                : <div className="nv-placeholder">🍗</div>}

              <div className="nv-info">
                <h3>{name}</h3>
                <p>⭐ 4.5 · Fresh Quality</p>

                <div className="nv-price">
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
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default NonVeg;



