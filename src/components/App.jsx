```jsx
import { useState } from "react";
import recipes from "./data/recipes.json";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import RecipeModal from "./components/RecipeModal";

function App() {
  const [query, setQuery] = useState("");
  const [modalRecipe, setModalRecipe] = useState(null);

  const filtered = recipes.filter(r =>
    r.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Header />
      <SearchBar query={query} setQuery={setQuery} />
      <RecipeList recipes={filtered} setModalRecipe={setModalRecipe} />
      <RecipeModal recipe={modalRecipe} close={() => setModalRecipe(null)} />
    </>
  );
}

export default App;
```
