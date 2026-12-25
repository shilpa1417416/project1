import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Desserts.css";

const names = [
  "Chocolate Cake","Cheesecake", "Gulab Jamun",
  "Jalebi", "Rasgulla", "Ice Cream", "Red Velvet Cake",
  "Chocolate Donut", "Tiramisu", "Kheer", "Ras Malai",
  "Kulfi", "Chocolate Mousse", "Gajar Halwa"
];

function Desserts() {
  const [photos, setPhotos] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    names.forEach(async name => {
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
      } catch {}
    });
  }, []);

  return (
    <div className="ds-page">
      <ToastContainer position="bottom-center" autoClose={2000} />

      <header className="ds-hero">
        <span>🍊 FRESHMART</span>
        <h1>Delicious Desserts 🍰</h1>
        <p>Sweet treats delivered to your doorstep.</p>
      </header>

      <h2>Popular Desserts</h2>

      <div className="ds-grid">
        {names.map((name, i) => (
          <div className="ds-card" key={name}>
            <img src={photos[name]?.thumburl} alt={name} />
            <div className="ds-info">
              <h3>{name}</h3>
              <p>🍫 Sweet Treat</p>
              <strong>₹{99 + i * 10}</strong>
              <button onClick={() => {
                dispatch(addToCart({
                  id: 100 + i, name, price: 99 + i * 10, quantity: 1
                }));
                toast.success(`${name} added to cart!`);
              }}>ADD +</button>

              {photos[name] && (
                <a href={photos[name].descriptionurl}>Photo credit</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Desserts;