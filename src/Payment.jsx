import { QRCodeSVG } from "qrcode.react";

function Payment({ total }) {
  const upi = `upi://pay?pa=YOUR_UPI_ID&pn=FreshMart&am=${total.toFixed(2)}&cu=INR`;

  return (
    <div className="payment-box">
      <h2>📱 Scan & Pay</h2>
      <p>Pay ₹{total.toFixed(2)}</p>

      <QRCodeSVG value={upi} size={200} />

      <p>Scan using PhonePe or Google Pay</p>
      <a href={upi}>Open UPI App</a>
    </div>
  );
}

export default Payment;