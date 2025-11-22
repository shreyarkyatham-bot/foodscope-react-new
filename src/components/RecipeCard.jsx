```jsx
export default function RecipeCard({ recipe, onOpen }) {
  return (
    <div className="recipe-card" onClick={onOpen}>
      <h3>{recipe.name}</h3>
      <p>{recipe.cuisine} • {recipe.time}</p>
    </div>
  );
}
```
