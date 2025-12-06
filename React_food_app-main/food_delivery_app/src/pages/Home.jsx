import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const categories = [
  { name: "Biryani", img: "https://www.themealdb.com/images/media/meals/xrttsx1487339558.jpg" },
  { name: "Pizza", img: "https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg" },
  { name: "Burger", img: "https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg" },
  { name: "Dessert", img: "https://www.themealdb.com/images/media/meals/qtuwxu1468233098.jpg" },
  { name: "Drinks", img: "https://www.thecocktaildb.com/images/media/drink/vyxwut1468875960.jpg" }
];


  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">
        <h1>Delicious Food Delivered To Your Doorstep 🍽️</h1>
        <p>Order fresh meals anytime — fast delivery guaranteed!</p>

        <button className="explore-btn" onClick={() => navigate("/menu")}>
          Explore Menu →
        </button>
      </div>

      {/* POPULAR CATEGORIES */}
      <section className="category-section">
        <h2>Popular Categories</h2>

        <div className="category-container">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="category-card"
              onClick={() => navigate(`/menu?q=${cat.name}`)}
            >
              <img src={cat.img} alt={cat.name} />
              <p>{cat.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
