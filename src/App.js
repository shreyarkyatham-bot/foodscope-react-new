<<<<<<< HEAD
import React, { useState } from "react";
import recipes from "./data/recipes.json";

function App() {
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>FoodScope 🍽️</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          fontSize: "16px",
          marginBottom: "20px",
        }}
      />

      {/* Recipe List */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredRecipes.map((item) => (
          <div
            key={item.id}
            style={{
              width: "250px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>{item.name}</h3>
            <p><b>Cuisine:</b> {item.cuisine}</p>
            <p><b>Time:</b> {item.time}</p>
          </div>
        ))}
      </div>
=======
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
>>>>>>> c4ae94c6eca0fe1832496e7cf14a643ecf1b91c3
    </div>
  );
}

export default App;
