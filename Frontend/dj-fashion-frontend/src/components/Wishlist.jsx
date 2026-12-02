// import { useEffect, useState } from "react";
// import {
//   getWishlist,
//   removeWishlistItem,
// } from "../services/wishlistService";

// function Wishlist() {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadWishlist = async () => {
//     try {
//       const data = await getWishlist();
//       setItems(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadWishlist();
//   }, []);

//   const handleRemove = async (id) => {
//     try {
//       await removeWishlistItem(id);
//       setItems((previous) =>
//         previous.filter((item) => item.id !== id)
//       );
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   if (loading) return <h2>Loading wishlist...</h2>;

//   return (
//     <div className="wishlist-page">
//       <h1>My Wishlist</h1>

//       {error && <p>{error}</p>}

//       {items.length === 0 ? (
//         <p>Your wishlist is empty.</p>
//       ) : (
//         <div className="wishlist-grid">
//           {items.map((item) => {
//             const product = item.product;

//             const imageUrl = product.image
//               ? product.image.startsWith("http")
//                 ? product.image
//                 : `http://127.0.0.1:8000${product.image}`
//               : "";

//             return (
//               <div className="wishlist-card" key={item.id}>
//                 {imageUrl && (
//                   <img src={imageUrl} alt={product.name} />
//                 )}

//                 <h3>{product.name}</h3>

//                 <p>
//                   ₹{Number(product.price).toLocaleString("en-IN")}
//                 </p>

//                 <button onClick={() => handleRemove(item.id)}>
//                   Remove
//                 </button>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Wishlist;







import { useEffect, useState } from "react";
import {
  getWishlist,
  removeWishlistItem,
} from "../services/wishlistService";
import { Heart, Trash2 } from "lucide-react";
import "./Wishlist.css";

function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  const loadWishlist = async () => {
    try {
      const data = await getWishlist();
      setItems(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      setError("Please login to view your wishlist.");
      setLoading(false);
      return;
    }

    loadWishlist();
  }, []);

  const handleRemove = async (id) => {
    setRemovingId(id);
    setError("");

    try {
      await removeWishlistItem(id);

      setItems((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingId(null);
    }
  };

  if (loading) {
    return <div className="wishlist-loading">Loading your wishlist...</div>;
  }

  return (
    <main className="wishlist-page">
      <div className="wishlist-header">
        <div>
          <span>MY ACCOUNT / SAVED ITEMS</span>
          <h1>My Wishlist</h1>
          <p className="wishlist-header-description">
            Your favourite styles, all in one place.
          </p>
        </div>

        <span className="wishlist-count">
          {items.length} {items.length === 1 ? "ITEM" : "ITEMS"}
        </span>
      </div>

      {error && <div className="wishlist-error">{error}</div>}

      {items.length === 0 ? (
        <div className="wishlist-empty">
          <Heart size={42} />
          <h2>Your wishlist is empty</h2>
          <p>Save the styles you love and find them here later.</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {items.map((item) => {
            const product = item.product;

            const imageUrl = product.image
              ? product.image.startsWith("http")
                ? product.image
                : `http://127.0.0.1:8000${product.image}`
              : "";

            return (
              <article className="wishlist-card" key={item.id}>
                <div className="wishlist-image">
                  {imageUrl ? (
                    <img src={imageUrl} alt={product.name} />
                  ) : (
                    <span className="wishlist-image-placeholder">
                      No product image
                    </span>
                  )}
                </div>

                <div className="wishlist-info">
                  <span className="wishlist-category">
                    {product.category || "DJ FASHION"}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="wishlist-price">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </p>

                  <button
                    className="wishlist-remove-btn"
                    onClick={() => handleRemove(item.id)}
                    disabled={removingId === item.id}
                  >
                    <Trash2 size={14} />
                    {removingId === item.id ? "Removing..." : "Remove from Wishlist"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
