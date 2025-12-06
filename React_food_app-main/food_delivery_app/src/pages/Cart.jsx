import { useEffect, useState } from "react";
import CartItem from "../components/CartItem";
import "./Cart.css";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const increment = (id) => {
    setCart(prev => {
      const updated = prev.map(item =>
        item.idMeal === id ? { ...item, quantity: item.quantity + 1 } : item
      );
      localStorage.setItem("cart", JSON.stringify(updated));
      window.dispatchEvent(new Event("cartUpdated"));
      return updated;
    });
  };

  const decrement = (id) => {
    setCart(prev => {
      const updated = prev
        .map(item =>
          item.idMeal === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0);

      localStorage.setItem("cart", JSON.stringify(updated));
      window.dispatchEvent(new Event("cartUpdated"));
      return updated;
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <>
          <p>Your cart is empty 😔</p>
          <button
            className="explore-btn"
            onClick={() => navigate("/menu")}
          >
            🔍 Explore Recipes
          </button>
        </>
      ) : (
        <>
          {cart.map(item => (
            <CartItem
              key={item.idMeal}
              item={item}
              onIncrement={increment}
              onDecrement={decrement}
            />
          ))}

          <h3>Total: ₹{total}</h3>

          <Link to="/checkout">
            <button className="checkout-btn">Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}
