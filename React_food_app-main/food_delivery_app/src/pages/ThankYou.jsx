import { useNavigate } from "react-router-dom";
import "./ThankYou.css";

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="thankyou">
      <h1>🎉 Thank You for Your Order!</h1>
      <p>Your delicious meal is on the way 🚚🔥</p>

      <div className="truck-road">
        <span className="smoke">💨</span>
        <span className="truck">🚚</span>
      </div>

      <button className="order-again-btn" onClick={() => navigate("/menu")}>
        Order Again 🍽
      </button>
    </div>
  );
}
