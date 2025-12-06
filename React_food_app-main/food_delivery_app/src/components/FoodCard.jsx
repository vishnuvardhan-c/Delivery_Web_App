import "./FoodCard.css";

export default function FoodCard({ meal, onAddToCart, onClick }) {
  return (
    <div className="meal-card" onClick={onClick}>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-img" />

      <h3 className="meal-title">{meal.strMeal}</h3>
      <p className="meal-price">₹{meal.price}</p>

      <button
        className="add-btn"
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(meal);
        }}
      >
        🛒 Add to Cart
      </button>
    </div>
  );
}
