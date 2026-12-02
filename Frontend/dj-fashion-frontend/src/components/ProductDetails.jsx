// import { useParams } from "react-router-dom";
// import { products } from "../data/products";

// import { useState } from "react";

// import "./ProductDetails.css";

// function ProductDetails({ addToCart }) {
//   const [selectedSize, setSelectedSize] = useState("");
//   const { id } = useParams();

//   const product = products.find(
//     (item) => item.id === Number(id)
//   );

//   if (!product) {
//     return <h2>Product not found</h2>;
//   }

//   return (
//     <div className="product-details">
//       <img
//         src={product.image}
//         alt={product.name}
//         width="350"
//       />

//       <h1>{product.name}</h1>

//       <p>{product.category}</p>

//       <h2>₹{product.price.toLocaleString("en-IN")}</h2>
//       {/* <div className="size-selection">
//         <h3>Select Size</h3>

//         {["S", "M", "L", "XL"].map((size) => (
//             <button
//                 key={size}
//                 onClick={() => setSelectedSize(size)}
//                 className={selectedSize === size ? "selected" : ""}
//             >
//                 {size}
//             </button>
//         ))}
//       </div> */}
//       {product.category !== "ACCESSORIES" && (
//         <div className="size-selection">
//             <h3>Select Size</h3>

//             {(product.category === "FOOTWEAR"
//                 ? ["6", "7", "8", "9", "10"]
//                 : product.category === "TROUSERS"
//                 ? ["30", "32", "34", "36"]
//                 : ["S", "M", "L", "XL"]
//             ).map((size) => (
//                 <button
//                     key={size}
//                     onClick={() => setSelectedSize(size)}
//                     className={selectedSize === size ? "selected" : ""}
//                 >   
//                     {size}
//                 </button>
//             ))}
//         </div>
//       )}
//       {/* <button className="add-to-cart">
//         Add to Cart
//       </button> */}
//       <button
//         className="add-to-cart"
//         onClick={() => {
//             // if (!selectedSize) {
//             // alert("Please select a size");
//             if (product.category !== "ACCESSORIES" && !selectedSize) {
//                 alert("Please select a size");

//                 return;
//             }
//             addToCart(product, selectedSize);
//             alert(`Product added to cart. Size: ${selectedSize}`);
//         }}
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// }

// export default ProductDetails;





// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { addWishlistItem } from "../services/wishlistService";
// import "./ProductDetails.css";

// function ProductDetails({ addToCart }) {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // All states must be declared before conditional returns
//   const [product, setProduct] = useState(null);
//   const [selectedSize, setSelectedSize] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [wishlistMessage, setWishlistMessage] = useState("");

//   // Fetch product
//   useEffect(() => {
//     const fetchProduct = async () => {
//       setLoading(true);
//       setError("");
//       setProduct(null);
//       setSelectedSize("");

//       try {
//         const response = await fetch(
//           `http://127.0.0.1:8000/api/products/${id}/`
//         );

//         if (!response.ok) {
//           throw new Error("Product not found");
//         }

//         const data = await response.json();

//         setProduct({
//           ...data,
//           image: data.image
//             ? `http://127.0.0.1:8000${data.image}`
//             : "",
//         });
//       } catch (err) {
//         setError("Unable to load product details.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [id]);

//   // Add to Wishlist
//   const handleAddToWishlist = async () => {
//     if (!localStorage.getItem("token")) {
//       alert("Please login to add products to your wishlist.");
//       navigate("/login");
//       return;
//     }

//     try {
//       await addWishlistItem(product.id);
//       setWishlistMessage("Added to your wishlist!");
//     } catch (err) {
//       setWishlistMessage(err.message);
//     }
//   };

//   // Conditional returns AFTER all hooks
//   if (loading) {
//     return <h2>Loading product...</h2>;
//   }

//   if (error || !product) {
//     return <h2>{error || "Product not found"}</h2>;
//   }

//   const sizes =
//     product.sizes?.length > 0
//       ? product.sizes
//       : product.category === "FOOTWEAR"
//       ? ["6", "7", "8", "9", "10"]
//       : product.category === "TROUSERS"
//       ? ["30", "32", "34", "36"]
//       : ["S", "M", "L", "XL"];

//   return (
//     <div className="product-details">
//       {product.image && (
//         <img
//           src={product.image}
//           alt={product.name}
//           width="350"
//         />
//       )}

//       <h1>{product.name}</h1>

//       <p>{product.category}</p>

//       <h2>
//         ₹{Number(product.price).toLocaleString("en-IN")}
//       </h2>

//       <p>{product.description}</p>

//       {product.category !== "ACCESSORIES" && (
//         <div className="size-selection">
//           <h3>Select Size</h3>

//           {sizes.map((size) => (
//             <button
//               key={size}
//               type="button"
//               onClick={() => setSelectedSize(size)}
//               className={
//                 selectedSize === size ? "selected" : ""
//               }
//             >
//               {size}
//             </button>
//           ))}
//         </div>
//       )}

//       <button
//         className="add-to-cart"
//         onClick={() => {
//           if (
//             product.category !== "ACCESSORIES" &&
//             !selectedSize
//           ) {
//             alert("Please select a size");
//             return;
//           }

//           addToCart(product, selectedSize);
//           alert("Product added to cart");
//         }}
//       >
//         Add to Cart
//       </button>

//       <button
//         type="button"
//         className="add-to-wishlist"
//         onClick={handleAddToWishlist}
//       >
//         ♡ Add to Wishlist
//       </button>

//       {wishlistMessage && (
//         <p>{wishlistMessage}</p>
//       )}
//     </div>
//   );
// }

// export default ProductDetails;









import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { addWishlistItem } from "../services/wishlistService";
import "./ProductDetails.css";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [wishlistMessage, setWishlistMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      setProduct(null);
      setSelectedSize("");
      setQuantity(1);
      setWishlistMessage("");

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/products/${id}/`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct({
          ...data,
          image: data.image
            ? data.image.startsWith("http")
              ? data.image
              : `http://127.0.0.1:8000${data.image}`
            : "",
        });
      } catch (err) {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-message">
        <div className="product-detail-spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-message">
        <h2>{error || "Product not found"}</h2>
        <Link to="/">Back to Shopping</Link>
      </div>
    );
  }

  const stock = Number(product.stock || 0);
  const outOfStock = stock <= 0;
  const isAccessory = product.category === "ACCESSORIES";

  const sizes =
    product.sizes?.length > 0
      ? product.sizes
      : product.category === "FOOTWEAR"
      ? ["6", "7", "8", "9", "10"]
      : product.category === "TROUSERS"
      ? ["30", "32", "34", "36"]
      : ["S", "M", "L", "XL"];

  const handleAddToWishlist = async () => {
    if (!localStorage.getItem("token")) {
      alert("Please login to add products to your wishlist.");
      navigate("/login");
      return;
    }

    try {
      await addWishlistItem(product.id);
      setWishlistMessage("Added to your wishlist!");
    } catch (err) {
      setWishlistMessage(err.message);
    }
  };

  const handleAddToCart = () => {
    if (outOfStock) {
      alert("Sorry, this product is out of stock.");
      return;
    }

    if (!isAccessory && !selectedSize) {
      alert("Please select a size.");
      return;
    }

    if (quantity < 1 || quantity > stock) {
      alert("Please select a valid quantity.");
      return;
    }

    addToCart(product, selectedSize, quantity);
  };

  const increaseQuantity = () => {
    setQuantity((current) => Math.min(current + 1, stock));
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(current - 1, 1));
  };

  return (
    <div className="product-detail-page">

      <div className="product-detail-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="product-detail-container">

        {/* Product Image */}
        <div className="product-detail-image-wrapper">

          {product.image ? (
            <img
              className="product-detail-image"
              src={product.image}
              alt={product.name}
            />
          ) : (
            <div className="product-detail-no-image">
              No product image available
            </div>
          )}

          {outOfStock && (
            <span className="detail-stock-badge">
              OUT OF STOCK
            </span>
          )}

        </div>

        {/* Product Information */}
        <div className="product-detail-info">

          <p className="detail-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <div className="detail-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </div>

          <div className="detail-divider"></div>

          <p className="detail-description">
            {product.description || "No description available."}
          </p>

          {/* Stock */}
          <div className="detail-stock-section">

            {outOfStock ? (
              <p className="detail-out-stock">
                <span></span>
                Currently unavailable
              </p>
            ) : stock <= 5 ? (
              <p className="detail-low-stock">
                <span></span>
                Hurry! Only {stock} left in stock.
              </p>
            ) : (
              <p className="detail-in-stock">
                <span></span>
                In Stock ({stock} available)
              </p>
            )}

          </div>

          {/* Size Selection */}
          {!isAccessory && (
            <div className="detail-size-section">

              <div className="detail-section-heading">
                <h3>Select Size</h3>
                <span>{selectedSize ? `Selected: ${selectedSize}` : "Choose your size"}</span>
              </div>

              <div className="detail-size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    disabled={outOfStock}
                    className={
                      selectedSize === size
                        ? "detail-size-button selected"
                        : "detail-size-button"
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

            </div>
          )}

          {/* Quantity */}
          {!outOfStock && (
            <div className="detail-quantity-section">
              <h3>Quantity</h3>

              <div className="detail-quantity-control">
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={quantity >= stock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="detail-action-buttons">

            <button
              className="detail-add-cart"
              disabled={outOfStock}
              onClick={handleAddToCart}
            >
              {outOfStock ? "OUT OF STOCK" : "ADD TO CART"}
            </button>

            <button
              type="button"
              className="detail-wishlist"
              onClick={handleAddToWishlist}
            >
              ♡
            </button>

          </div>

          {wishlistMessage && (
            <p className="detail-wishlist-message">
              {wishlistMessage}
            </p>
          )}

          <div className="detail-extra-info">
            <p>✓ Quality products from DJ Fashion</p>
            <p>✓ Secure shopping experience</p>
            <p>✓ Easy order tracking</p>
          </div>

        </div>

      </div>

      <div className="detail-back-link">
        <button onClick={() => navigate("/")}>
          ← Continue Shopping
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;
