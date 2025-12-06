import './CartItem.css';

export default function CartItem({ item, onIncrement, onDecrement }) {
  return (
    <div className="cart-item">
      <img src={item.strMealThumb} alt={item.strMeal} />
      <div className="cart-details">
        <h4>{item.strMeal}</h4>
        <p>₹{item.price}</p>
        <div className="quantity-controls">
          <button onClick={() => onDecrement(item.idMeal)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onIncrement(item.idMeal)}>+</button>
        </div>
      </div>
    </div>
  );
}
