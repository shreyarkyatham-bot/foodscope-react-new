```jsx
export default function SearchBar({ query, setQuery }) {
  return (
    <input
      className="search"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search recipes..."
    />
  );
}
```

