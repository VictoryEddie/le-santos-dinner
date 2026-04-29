import { useEffect, useState } from "react";
import FoodPage from "./pages/FoodPage";
import IngredientsPage from "./pages/IngredientsPage";

function getCurrentRoute(hash = window.location.hash) {
  // Match recipe name in URL (could be encoded)
  const recipeMatch = hash.match(/^#\/recipes\/(.+)$/);

  if (recipeMatch) {
    return {
      type: "recipe",
      recipeName: decodeURIComponent(recipeMatch[1]),
    };
  }

  return { type: "home" };
}

function App() {
  const [route, setRoute] = useState(() => getCurrentRoute());
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    function handleHashChange() {
      setRoute(getCurrentRoute());
    }

    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    // If we're not on the home page, redirect to home to show search results
    if (route.type !== "home") {
      window.location.hash = "#/";
    }
  };

  if (route.type === "recipe") {
    return (
      <IngredientsPage
        recipeName={route.recipeName}
        searchQuery={searchQuery}
        onSearch={handleSearch}
      />
    );
  }

  return (
    <FoodPage
      searchQuery={searchQuery}
      onSearch={handleSearch}
    />
  );
}

export default App;
