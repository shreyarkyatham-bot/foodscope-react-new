```jsx
import RecipeCard from "./RecipeCard";

export default function RecipeList({ recipes, setModalRecipe }) {
  return (
    <div className="recipes-container">
      {recipes.map(r => (
        <RecipeCard key={r.id} recipe={r} onOpen={() => setModalRecipe(r)} />
      ))}
    </div>
  );
}
```
