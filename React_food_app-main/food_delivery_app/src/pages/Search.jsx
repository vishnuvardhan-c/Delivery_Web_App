import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Search.css";

export default function Search() {
  const { search } = useLocation();
  const query = new URLSearchParams(search).get("q");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      setLoading(true);
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      const data = await res.json();

      if (data.meals) {
        const updated = data.meals.map(meal => ({
          ...meal,
          price: Math.floor(Math.random() * 300 + 100),
          quantity: 1,
        }));
        setResults(updated);
      } else {
        setResults([]);
      }

      setLoading(false);
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="search-container">
      <h2>Search results for: <span className="highlight">{query}</span></h2>

      {loading ? (
        <p>Searching...</p>
      ) : (
        <div className="search-results">
          {results.length === 0 ? (
            <p className="no-result">❌ No food items found.</p>
          ) : (
            results.map((item, index) => (
              <div key={index} className="search-card">
                <img src={item.strMealThumb} alt={item.strMeal} />
                <h3>{item.strMeal}</h3>
                <p>₹{item.price}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
