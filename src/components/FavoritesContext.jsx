```jsx
import { createContext, useContext, useState } from "react";

const FavContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (recipe) => {
    setFavorites(prev =>
      prev.find(f => f.id === recipe.id)
        ? prev.filter(f => f.id !== recipe.id)
        : [...prev, recipe]
    );
  };

  return (
    <FavContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavContext.Provider>
  );
}

export const useFavorites = () => useContext(FavContext);
```
```jsx
import { createContext, useContext, useState } from "react";

const FavContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (recipe) => {
    setFavorites(prev =>
      prev.find(f => f.id === recipe.id)
        ? prev.filter(f => f.id !== recipe.id)
        : [...prev, recipe]
    );
  };

  return (
    <FavContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavContext.Provider>
  );
}

export const useFavorites = () => useContext(FavContext);
```
