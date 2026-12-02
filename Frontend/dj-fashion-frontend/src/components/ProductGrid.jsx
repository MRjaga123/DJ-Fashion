// // import { useState } from "react";
// import ProductCard from "./ProductCard";
// import "./ProductGrid.css";

// // import { products } from "../data/products";

// function ProductGrid({ selectedCategory, setSelectedCategory, searchTerm }) {
// //   const [selectedCategory, setSelectedCategory] = useState("ALL");
// //   const filteredProducts =
// //   selectedCategory === "ALL"
// //     ? products
// //     : products.filter(
// //         (product) => product.category === selectedCategory
// //       );
//     const filteredProducts = products.filter((product) => {
//         const matchesCategory =
//             selectedCategory === "ALL" ||
//             product.category === selectedCategory;

//         const matchesSearch = product.name
//             .toLowerCase()
//             .includes(searchTerm.toLowerCase().trim());

//         return matchesCategory && matchesSearch;
//     });
//   return (
//     <section className="products-section">
//       <div className="products-heading">
//         <div>
//           <p className="section-eyebrow">CURATED FOR YOU</p>
//           <h2>New Arrivals</h2>
//         </div>
//         {/* <p className="products-count">
//           {products.length} Toatal products
//         </p> */}
//         <p className="products-count">
//           {filteredProducts.length} Filtered products
//         </p>
//       </div>

//       <div className="filter-buttons">
//         {["ALL", "T-SHIRTS", "SHIRTS", "TROUSERS", "FOOTWEAR", "ACCESSORIES"].map(
//             (category) => (
//                 <button
//                     key={category}
//                     type="button"
//                     className={selectedCategory === category ? "filter-button active" : "filter-button"}
//                     onClick={() => setSelectedCategory(category)}
//                   >
//                     {category}
//                 </button>
//             )
//         )}
//       </div>

//       {/* <div className="product-grid">
//         {filteredProducts.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div> */}
//       {filteredProducts.length > 0 ? (
//         <div className="product-grid">
//             {filteredProducts.map((product) => (
//                 <ProductCard key={product.id} product={product} />
//             ))}
//         </div>
//         ) : (
//         <div className="no-products">
//             <h3>No products found</h3>
//             <p>Try another search or select a different category.</p>
//         </div>
//       )}
//     </section>
//   );
// }

// export default ProductGrid;




// import ProductCard from "./ProductCard";
// import "./ProductGrid.css";

// function ProductGrid({ products, selectedCategory, setSelectedCategory, searchTerm,}) {
//   const filteredProducts = products.filter((product) => {
//     const matchesCategory =
//       selectedCategory === "ALL" ||
//       product.category === selectedCategory;

//     const matchesSearch = (product.name || "")
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase().trim());

//     return matchesCategory && matchesSearch;
//   });

//   return (
//     <section className="products-section">
//       <div className="products-heading">
//         <div>
//           <p className="section-eyebrow">CURATED FOR YOU</p>
//           <h2>New Arrivals</h2>
//         </div>

//         <p className="products-count">
//           {filteredProducts.length} Filtered products
//         </p>
//       </div>

//       <div className="filter-buttons">
//         {[
//           "ALL",
//           "T-SHIRTS",
//           "SHIRTS",
//           "TROUSERS",
//           "FOOTWEAR",
//           "ACCESSORIES",
//         ].map((category) => (
//           <button
//             key={category}
//             type="button"
//             className={
//               selectedCategory === category
//                 ? "filter-button active"
//                 : "filter-button"
//             }
//             onClick={() => setSelectedCategory(category)}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       {filteredProducts.length > 0 ? (
//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <ProductCard
//               key={product.id}
//               product={product}
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="no-products">
//           <h3>No products found</h3>
//           <p>
//             Try another search or select a different category.
//           </p>
//         </div>
//       )}
//     </section>
//   );
// }

// export default ProductGrid;





import ProductCard from "./ProductCard";
import "./ProductGrid.css";

function ProductGrid({
  products,
  selectedCategory,
  setSelectedCategory,
  ordering,
  setOrdering,
  totalProducts,
  page,
  setPage,
  hasNext,
  hasPrevious,
}) {
  const categories = [
    "ALL",
    "T-SHIRTS",
    "SHIRTS",
    "TROUSERS",
    "FOOTWEAR",
    "ACCESSORIES",
  ];

  return (
    <section className="products-section">
      <div className="products-heading">
        <div>
          <p className="section-eyebrow">CURATED FOR YOU</p>
          <h2>New Arrivals</h2>
        </div>

        <p className="products-count">
          {totalProducts} Products
        </p>
      </div>

      {/* Category filters */}
      <div className="filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              selectedCategory === category
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sorting */}
      <div className="product-toolbar">
        <label htmlFor="product-sort">Sort by:</label>

        <select
          id="product-sort"
          value={ordering}
          onChange={(event) => setOrdering(event.target.value)}
        >
          <option value="">Default</option>
          <option value="-created_at">Newest First</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      {/* Product cards */}
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="no-products">
          <h3>No products found</h3>
          <p>
            Try another search or select a different category.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalProducts > 0 && (
        <div className="pagination">
          <button
            type="button"
            disabled={!hasPrevious}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </button>

          <span>Page {page}</span>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

export default ProductGrid;
