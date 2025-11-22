```jsx
export default function RecipeModal({ recipe, close }) {
  if (!recipe) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{recipe.name}</h2>
        <p>Cuisine: {recipe.cuisine}</p>
        <p>Time: {recipe.time}</p>
        <button onClick={close}>Close</button>
      </div>
    </div>
  );
}
```

