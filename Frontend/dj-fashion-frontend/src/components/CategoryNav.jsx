
import "./CategoryNav.css";

const categories = [
  {
    name: "T-SHIRTS",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "SHIRTS",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "TROUSERS",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "FOOTWEAR",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=400&q=80",
  },
];

function CategoryNav({ selectedCategory, setSelectedCategory }) {
  return (
    <section className="category-section">
      <div className="category-list">
        {categories.map((category) => (
        //   <button
        //     className="category-item"
        //     key={category.name}
        //     type="button"
        //   >
          <button
                className={
                    selectedCategory === category.name
                    ? "category-item active"
                    : "category-item"
                }
                key={category.name}
                type="button"
                onClick={() => setSelectedCategory(category.name)}
            >
            <img
              className="category-image"
              src={category.image}
              alt={category.name}
            />

            <span className="category-name">{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryNav;
