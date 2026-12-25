import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";
import {decrementQuantity,incrementQuantity,removeFromCart,} from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import QRCode from "react-qr-code";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

function Cart() {
  const cartItems = useSelector((globalState) => globalState.cart);
  const dispatch = useDispatch();

  const [customerEmail, setCustomerEmail] = useState("");

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Checkout function
  const handleCheckout = async () => {

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!customerEmail.trim()) {
      toast.error("Please enter your email address!");
      return;
    }

    const orderId = `ORDER-${Date.now()}`;

    const templateParams = {
      order_id: orderId,

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
      })),

      cost: {
        shipping: 50,
        tax: 100,
        platform_fee: 50,
        total: totalAmount.toFixed(2),
      },

      email: customerEmail,
    };

    try {
      // Send order confirmation email
      await emailjs.send(
        "service_20o2vrm",
        "template_bif1bve",
        templateParams,
        "YLkVrQekasv3J0wsk"
      );

      // Success popup
      await Swal.fire({
        icon: "success",
        title: "🎉 Order Placed!",
        text: `Your order has been placed successfully. Order ID: ${orderId}`,

        showConfirmButton: true,
        confirmButtonText: "Track Order",
        confirmButtonColor: "#2563eb",

        showCancelButton: true,
        cancelButtonText: "Close",
        cancelButtonColor: "#ef4444",

        timer: 5000,
        timerProgressBar: true,
      });

      // Confetti animation
      const duration = 5000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 30,
          angle: 90,
          spread: 30,
          startVelocity: 20,
          origin: {
            x: Math.random(),
            y: 1.2,
          },
          gravity: -0.3,
          colors: [
            "#FF0000",
            "#00FF00",
            "#0000FF",
            "#FFFF00",
            "#FF69B4",
          ],
          shapes: ["circle"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();

    } catch (error) {
      console.error("Email sending failed:", error);

      Swal.fire({
        icon: "error",
        title: "Email Failed!",
        text: "Unable to send order confirmation. Please try again.",
      });
    }
  };

  // Cart UI
  return (
    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      <ToastContainer position="top-right" autoClose={5000} />

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>

            <h3>Product Name: {item.name}</h3>

            <h3>Price: ₹{item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            <h3>
              Total Price: ₹{item.price * item.quantity}
            </h3>

            <button
              onClick={() => {
                dispatch(removeFromCart(item));
                toast.error(
                  `Product ${item.name} removed from cart successfully!`
                );
              }}
            >
              Remove
            </button>

            <button
              onClick={() => dispatch(incrementQuantity(item))}
            >
              +
            </button>

            <button
              onClick={() => dispatch(decrementQuantity(item))}
            >
              -
            </button>

          </div>
        ))
      )}

      <h1>The Total Amount: ₹{totalAmount.toFixed(2)}</h1>

      {/* QR Code Payment */}

      <QRCode
        value={`upi://pay?pa=7207587845@ybl&pn=shilpastore&am=${totalAmount.toFixed(2)}&cu=INR`}
      />

      {/* Customer Email */}

      <div>
        <label>
          📧 Enter your Gmail to receive order confirmation:
        </label>

        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      {/* Checkout Button */}

      <button onClick={handleCheckout}>
        ✅ Checkout & Send Email
      </button>

    </div>
  );
}

export default Cart;