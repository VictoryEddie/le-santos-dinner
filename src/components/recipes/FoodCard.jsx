function getMetaItems(recipe) {
  const metaItems = [];

  if (recipe.cuisine) {
    metaItems.push(recipe.cuisine);
  }

  if (recipe.category) {
    metaItems.push(recipe.category);
  }

  if (recipe.tags) {
    recipe.tags.slice(0, 2).forEach(tag => {
      if (tag !== recipe.cuisine && tag !== recipe.category && !metaItems.includes(tag)) {
        metaItems.push(tag);
      }
    });
  }

  return metaItems.slice(0, 4);
}

function FoodCard({ recipe, isLoading, onSearch }) {
  if (isLoading) {
    return (
      <div className="food-card is-loading" aria-busy="true">
        <div className="food-card-image skeleton" />
        <div className="food-card-content">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-button" />
        </div>
      </div>
    );
  }

  const { image, name, description, detailsPath } = recipe;
  const metaItems = getMetaItems(recipe);

  return (
    <article className="food-card">
      <div className="food-card-image">
        <img
          src={image}
          srcSet={`${image} 1x, ${image} 2x`}
          alt={name}
          loading="lazy"
        />
      </div>
      <div className="food-card-content">
        <h3>{name}</h3>
        <p className="food-description">{description}</p>

        {metaItems.length > 0 && (
          <div className="food-meta" aria-label={`Details for ${name}`}>
            {metaItems.map((item) => {
              if (onSearch) {
                return (
                  <span 
                    key={item} 
                    onClick={(e) => {
                      e.preventDefault();
                      onSearch(item);
                    }}
                    style={{ cursor: 'pointer' }}
                    role="button"
                    tabIndex={0}
                  >
                    {item}
                  </span>
                );
              }
              return <span key={item}>{item}</span>;
            })}
          </div>
        )}

        <a
          className="recipe-btn"
          href={detailsPath}
          aria-label={`View the recipe for ${name}`}
        >
          View Recipe
        </a>
      </div>
    </article>
  );
}

export default FoodCard;
