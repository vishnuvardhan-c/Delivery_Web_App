import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FoodCard from "../components/FoodCard";
import "./Menu.css";

export default function Menu() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const navigate = useNavigate();

  useEffect(() => {
    fetchMeals("chicken");
  }, []);

  const fetchMeals = async (query) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    if (data.meals) {
      const updated = data.meals.map(meal => ({
        ...meal,
        price: Math.floor(Math.random() * 300 + 100),
        quantity: 1
      }));
      setMeals(updated);
      localStorage.setItem("menu", JSON.stringify(updated));
      setCurrentPage(1);
    } else {
      setMeals([]);
      localStorage.setItem("menu", JSON.stringify([]));
      setCurrentPage(1);
    }
  };

  const addToCart = (meal) => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login to add items");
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

  const handleSearch = () => {
    if (search.trim()) fetchMeals(search);
  };

  // Pagination
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const paginatedMeals = meals.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(meals.length / itemsPerPage);

  return (
    <div className="menu">
      <h2>Menu</h2>

      <div className="search-container">
        <input
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="meal-grid">
        {paginatedMeals.length > 0 ? (
          paginatedMeals.map(meal => (
            <FoodCard
              key={meal.idMeal}
              meal={meal}
              onAddToCart={() => addToCart(meal)}
              onClick={() => navigate(`/menu/${meal.idMeal}`)}
            />
          ))
        ) : (
          <p>No meals found</p>
        )}
      </div>

      {meals.length > 0 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
            ◀ Prev
          </button>

          <span>Page {currentPage} of {totalPages}</span>

          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
            Next ▶
          </button>
        </div>
      )}
    </div>
  );
}
