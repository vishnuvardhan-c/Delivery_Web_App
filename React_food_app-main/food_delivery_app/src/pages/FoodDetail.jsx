import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./FoodDetails.css";

export default function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.meals) {
          const m = data.meals[0];
          m.price = Math.floor(Math.random() * 300 + 100);
          m.quantity = 1;
          setMeal(m);
        }
      });
  }, [id]);

  const addToCart = () => {
    const user = localStorage.getItem("user");
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const found = cart.find(item => item.idMeal === meal.idMeal);

    if (found) found.quantity++;
    else cart.push({ ...meal, quantity: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    alert("Added to cart!");
  };

  if (!meal) return <h2 style={{ marginTop: "100px" }}>Loading...</h2>;

  return (
    <div className="food-detail-page">

      <div className="food-detail-image">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
      </div>

      <div className="food-detail-info">
        <h1>{meal.strMeal}</h1>
        <p><strong>Category:</strong> {meal.strCategory}</p>
        <p><strong>Origin:</strong> {meal.strArea}</p>

        <p className="detail-desc">{meal.strInstructions.slice(0, 200)}...</p>

        <h2 className="detail-price">₹{meal.price}</h2>

        <div className="detail-btns">
          <button className="back-btn" onClick={() => navigate("/menu")}>⬅ Back</button>
          <button className="add-btn" onClick={addToCart}>🛒 Add to Cart</button>
        </div>
      </div>

    </div>
  );
}
