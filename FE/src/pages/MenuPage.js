import React from "react";

function MenuPage() {
  const menuData = {
    starters: [
      {
        name: "Bruschetta",
        description:
          "Fresh tomatoes, basil, olive oil, and toasted baguette slices",
        price: 8.5,
      },
      {
        name: "Caesar Salad",
        description: "Crisp romaine with homemade Caesar dressing",
        price: 9.0,
      },
    ],
    mains: [
      {
        name: "Grilled Salmon",
        description: "Served with lemon butter sauce and seasonal vegetables",
        price: 22.0,
      },
      {
        name: "Ribeye Steak",
        description: "12 oz prime cut with garlic mashed potatoes",
        price: 28.0,
      },
      {
        name: "Vegetable Risotto",
        description: "Creamy Arborio rice with wild mushrooms",
        price: 18.0,
      },
    ],
    desserts: [
      {
        name: "Tiramisu",
        description: "Classic Italian dessert with mascarpone",
        price: 7.5,
      },
      {
        name: "Cheesecake",
        description: "Creamy cheesecake with berry compote",
        price: 7.0,
      },
    ],
    beverages: [
      {
        name: "Red Wine (Glass)",
        description: "A selection of Italian reds",
        price: 10.0,
      },
      {
        name: "White Wine (Glass)",
        description: "Crisp and refreshing",
        price: 9.0,
      },
      { name: "Craft Beer", description: "Local artisan brews", price: 6.0 },
      { name: "Espresso", description: "Strong and aromatic", price: 3.0 },
    ],
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Our Menu</h1>

      <div className="menu-section">
        <h2>Starters</h2>
        <div className="menu-grid">
          {menuData.starters.map((item, index) => (
            <div key={index} className="menu-item">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-section">
        <h2>Main Courses</h2>
        <div className="menu-grid">
          {menuData.mains.map((item, index) => (
            <div key={index} className="menu-item">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-section">
        <h2>Desserts</h2>
        <div className="menu-grid">
          {menuData.desserts.map((item, index) => (
            <div key={index} className="menu-item">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-section">
        <h2>Beverages</h2>
        <div className="menu-grid">
          {menuData.beverages.map((item, index) => (
            <div key={index} className="menu-item">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MenuPage;
