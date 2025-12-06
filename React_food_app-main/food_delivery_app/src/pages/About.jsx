import './About.css';

export default function About() {
  return (
    <div className="about">
      <h2>About YummyFood 🍴</h2>
      <p className="about-intro">
        Welcome to <strong>YummyFood</strong> – where taste meets tradition!  
        We serve food crafted with passion, fresh ingredients, and the love of cooking.
        Our chefs bring you delightful flavors from around the world.
      </p>

      <div className="specials">
        <h3>✨ What Makes Us Special</h3>
        <ul>
          <li>👨‍🍳 Master Chefs with 15+ years of experience</li>
          <li>🥗 100% Fresh & Organic Ingredients</li>
          <li>🚚 Super-fast Delivery Within 30 Minutes</li>
          <li>🧼 Hygienic Packaging & Safe Delivery</li>
        </ul>
      </div>

      <div className="today-specials">
        <h3>🔥 Today's Specials</h3>
        <div className="special-items">
          <div className="item-card">
            <img src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg" alt="Special 1" />
            <p>Spicy Arrabiata Pasta</p>
          </div>
          <div className="item-card">
            <img src="https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg" alt="Special 2" />
            <p>Grilled Chicken Caesar</p>
          </div>
          <div className="item-card">
            <img src="https://www.themealdb.com/images/media/meals/1548772327.jpg" alt="Special 3" />
            <p>Classic Ramen Bowl</p>
          </div>
        </div>
      </div>

      <div className="about-footer">
        🍽️ “A place where every meal tells a story.”
      </div>
    </div>
  );
}
