import { useState, useEffect } from "react";
import FoodCard from "./FoodCard";

const RECIPES_PER_PAGE = 15;

function RecipesSection({ recipes, isLoading, errorMessage, onSearch }) {
  const [currentPage, setCurrentPage] = useState(1);

  const hasRecipes = recipes.length > 0;
  const totalPages = Math.ceil(recipes.length / RECIPES_PER_PAGE);
  const activePage = Math.min(currentPage, totalPages || 1);
  const startIndex = (activePage - 1) * RECIPES_PER_PAGE;
  const visibleRecipes = recipes.slice(
    startIndex,
    startIndex + RECIPES_PER_PAGE,
  );

  function handlePageChange(nextPage) {
    setCurrentPage(nextPage);
  }

  function getCompactPaginationPages() {
    const pages = [];
    const maxPages = 6;

    if (totalPages <= maxPages) {
      // Show all pages if 6 or fewer
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Always show first page
    pages.push(1);

    // Calculate range around current page
    const range = 1;
    const start = Math.max(2, activePage - range);
    const end = Math.min(totalPages - 1, activePage + range);

    if (start > 2) {
      pages.push("...");
    }

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    if (end < totalPages - 1) {
      pages.push("...");
    }

    // Always show last page
    if (!pages.includes(totalPages)) {
      pages.push(totalPages);
    }

    return pages;
  }

  const paginationPages = getCompactPaginationPages();

  // Preload images for upcoming pages (current + next 2 pages)
  useEffect(() => {
    const pagesToPreload = 2;

    for (let i = 0; i <= pagesToPreload; i++) {
      const pageStart = (activePage - 1 + i) * RECIPES_PER_PAGE;
      const pageEnd = pageStart + RECIPES_PER_PAGE;
      const pageRecipes = recipes.slice(pageStart, pageEnd);

      pageRecipes.forEach((recipe) => {
        if (recipe.image) {
          const img = new Image();
          img.src = recipe.image;
        }
      });
    }
  }, [activePage, recipes]);

  return (
    <section className="recipes-section" id="recipes">
      <div className="recipes-container">
        <div className="section-head">
          <div>
            <p className="section-label">Featured recipes</p>
            <h2 className="section-title">Fresh from the kitchen</h2>
          </div>
        </div>

        {errorMessage && <p className="recipes-error">{errorMessage}</p>}

        {isLoading && (
          <div className="recipes-grid">
            {Array.from({ length: RECIPES_PER_PAGE }, (_, index) => (
              <FoodCard key={`skeleton-${index}`} isLoading />
            ))}
          </div>
        )}

        {!isLoading && !errorMessage && !hasRecipes && (
          <p className="recipes-empty">No recipes are available right now.</p>
        )}

        {!isLoading && !errorMessage && hasRecipes && (
          <>
            <div className="recipes-grid">
              {visibleRecipes.map((recipe) => (
                <FoodCard key={recipe.id} recipe={recipe} onSearch={onSearch} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                className="recipes-pagination"
                aria-label="Featured recipes pages"
              >
                <button
                  type="button"
                  className="recipes-page-button"
                  onClick={() => handlePageChange(activePage - 1)}
                  disabled={activePage === 1}
                >
                  Previous
                </button>

                <div
                  className="recipes-page-list"
                  aria-label="Recipe page list"
                >
                  {paginationPages.map((page, index) => {
                    if (page === "...") {
                      return (
                        <span
                          key={`dots-${index}`}
                          className="recipes-page-dots"
                        >
                          ...
                        </span>
                      );
                    }

                    return (
                      <button
                        key={page}
                        type="button"
                        className={`recipes-page-button recipes-page-number${
                          page === activePage ? " is-active" : ""
                        }`}
                        onClick={() => handlePageChange(page)}
                        aria-current={page === activePage ? "page" : undefined}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="recipes-page-button"
                  onClick={() => handlePageChange(activePage + 1)}
                  disabled={activePage === totalPages}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default RecipesSection;
