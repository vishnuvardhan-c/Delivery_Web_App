import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    city: "",
    address: "",
    pincode: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // VALIDATION
    if (name === "phone") {
      if (!/^[0-9]{0,10}$/.test(value)) return; // only numbers up to 10 digits
    }
    if (name === "pincode") {
      if (!/^[0-9]{0,6}$/.test(value)) return; // only numbers up to 6 digits
    }

    setFormData({ ...formData, [name]: value });
  };

  const handlePlaceOrder = () => {
    if (
      !formData.fullname ||
      !formData.phone ||
      !formData.city ||
      !formData.address ||
      !formData.pincode
    ) {
      alert("⚠ Please fill all delivery details");
      return;
    }

    if (formData.phone.length !== 10) {
      alert("📞 Phone number must be 10 digits");
      return;
    }

    if (formData.pincode.length !== 6) {
      alert("📍 Pincode must be 6 digits");
      return;
    }

    localStorage.removeItem("cart");
    window.dispatchEvent(new Event("cartUpdated"));

    alert("🎉 Order placed successfully!");
    navigate("/thankyou");
  };

  return (
    <div className="checkout-container" style={{ paddingTop: "90px" }}>
      
      <div className="checkout-left">
        <h2>Delivery Address</h2>

        <input type="text" name="fullname" placeholder="Full Name"
          value={formData.fullname} onChange={handleChange} />

        <input type="text" name="phone" placeholder="Phone Number"
          value={formData.phone} onChange={handleChange} />

        <input type="text" name="city" placeholder="City"
          value={formData.city} onChange={handleChange} />

        <input type="text" name="address" placeholder="Street Address"
          value={formData.address} onChange={handleChange} />

        <input type="text" name="pincode" placeholder="Pincode (6 digits)"
          value={formData.pincode} onChange={handleChange} />
      </div>

      <div className="checkout-right">
        <h2>Payment Method</h2>

        <div className="payment-methods">
          <label>
            <input 
              type="radio" 
              value="cod" 
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            /> Cash on Delivery
          </label>

          <label>
            <input 
              type="radio" 
              value="online"
              checked={paymentMethod === "online"} 
              onChange={() => setPaymentMethod("online")}
            /> Online Payment
          </label>
        </div>

        {paymentMethod === "online" && (
          <div className="qr-section">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=yummyfood@upi&pn=YummyFood&cu=INR"
              alt="QR Code"
            />
            <p>Scan to Pay</p>
          </div>
        )}

        <button className="place-order-btn" onClick={handlePlaceOrder}>
          Place Order
        </button>

        <p className="checkout-quote">🚚 "We deliver super fast – fresh to your door in no time!"</p>
      </div>
    </div>
  );
}
