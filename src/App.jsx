import React from "react";
import { BrowserRouter, NavLink, Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Desserts from "./Desserts";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Register from "./Register";
import Login from "./Login";
import Sweet from "./Sweet";
import "./App.css";


function App() {
  const cartItems = useSelector(state => state.cart);
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <NavLink to="/home" className="brand">
            <strong>FreshMart<span>.</span></strong>
            <small>FOOD DELIVERY</small>
          </NavLink>

          <div className="nav-menu">
            <NavLink to="/home" className="nav-link">🏠 Home</NavLink>
            <NavLink to="/veg" className="nav-link">🥦 Veg</NavLink>
            <NavLink to="/nonveg" className="nav-link">🍗 Non-Veg</NavLink>
            <NavLink to="/desserts" className="nav-link">🍰 Desserts</NavLink>
            <NavLink to="/sweets" className="nav-link">🍬 Sweets</NavLink>
            <NavLink to="/aboutus" className="nav-link">About Us</NavLink>
            <NavLink to="/cart" className="nav-link cart-link">
              🛒 Cart <span className="cart-count">{cartItems.length}</span>
            </NavLink>
          </div>

          <div className="nav-auth">
            {user ? (
              <>
                <span>Hi, {user.email?.split("@")[0]}</span>
                <button onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/register" className="nav-link">Register</NavLink>
                <NavLink to="/login" className="login-btn">Login</NavLink>
              </>
            )}
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/desserts" element={<Desserts />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/sweets" element={<Sweet />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;