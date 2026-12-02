// import { useNavigate } from "react-router-dom";

// function ProductCard({ product }) {
//   const navigate = useNavigate();
//   return (
//     // <article className="product-card" onClick={onClick}>
//     <article
//         className="product-card"
//         role="link"
//         tabIndex={0}
//         onClick={() => navigate(`/products/${product.id}`)}
//         onKeyDown={(event) => {
//             if (event.key === "Enter") {
//             navigate(`/products/${product.id}`);
//             }
//         }}>
//       <div className="product-image-container">
//         <img
//           className="product-image"
//           src={product.image}
//           alt={product.name}
//           loading="lazy"
//         />
//       </div>

//       <p className="product-category">{product.category}</p>

//       <h3 className="product-name">{product.name}</h3>

//       <p className="product-price">
//         ₹{product.price.toLocaleString("en-IN")}
//       </p>
//     </article>
//   );
// }

// export default ProductCard;




// import { useNavigate } from "react-router-dom";

// function ProductCard({ product }) {
//   const navigate = useNavigate();

//   const formattedPrice = Number(product.price || 0).toLocaleString("en-IN");

//   return (
//     <article
//       className="product-card"
//       role="link"
//       tabIndex={0}
//       onClick={() => navigate(`/products/${product.id}`)}
//       onKeyDown={(event) => {
//         if (event.key === "Enter" || event.key === " ") {
//           event.preventDefault();
//           navigate(`/products/${product.id}`);
//         }
//       }}
//     >
//       <div className="product-image-container">
//         {product.image ? (
//           <img
//             className="product-image"
//             src={product.image}
//             alt={product.name}
//             loading="lazy"
//           />
//         ) : (
//           <p>No image available</p>
//         )}
//       </div>

//       <p className="product-category">{product.category}</p>

//       <h3 className="product-name">{product.name}</h3>

//       <p className="product-price">
//         ₹{formattedPrice}
//       </p>
//     </article>
//   );
// }

// export default ProductCard;






import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const formattedPrice = Number(product.price || 0).toLocaleString("en-IN");
  const outOfStock = Number(product.stock) <= 0;

  return (
    <article
      className={`product-card ${outOfStock ? "out-of-stock-card" : ""}`}
      role="link"
      tabIndex={0}
      onClick={() => navigate(`/products/${product.id}`)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(`/products/${product.id}`);
        }
      }}
    >
      <div className="product-image-container">
        {product.image ? (
          <img
            className="product-image"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <p>No image available</p>
        )}

        {outOfStock && (
          <span className="stock-badge">Out of Stock</span>
        )}
      </div>

      <p className="product-category">{product.category}</p>

      <h3 className="product-name">{product.name}</h3>

      <p className="product-price">₹{formattedPrice}</p>

      {!outOfStock && Number(product.stock) <= 5 && (
        <p className="low-stock-message">
          Only {product.stock} left!
        </p>
      )}
    </article>
  );
}

export default ProductCard;
