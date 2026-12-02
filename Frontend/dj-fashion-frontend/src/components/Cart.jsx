// import "./Cart.css";

// import { Link } from "react-router-dom";

// function Cart({ cartItems, removeFromCart, updateQuantity }) {
// //   console.log("Cart component received:", cartItems);
//   const totalAmount = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );
//   return (
//     <div className="cart-page">
//       <h1>My Shopping Cart</h1>
//       {cartItems.length === 0 ? (
//         <p>Your cart is empty.</p>
//         ) : (
//         cartItems.map((item, index) => (
//             <div key={index} className="cart-item">
//                 <img src={item.image} alt={item.name} width="100" />
                
//                 <div className="cart-item-details">
//                     <h3>{item.name}</h3>

//                     <p>Price: ₹{item.price}</p>

//                     {item.selectedSize && (
//                         <p>Size: {item.selectedSize}</p>
//                     )}

//                 {/* <p>Quantity: {item.quantity}</p> */}
//                     <div className="quantity-controls">
//                         <button onClick={() => updateQuantity(index, -1)}>
//                             -
//                         </button>
//                         <span>{item.quantity}</span>
//                         <button onClick={() => updateQuantity(index, 1)}>
//                             +
//                         </button>
//                     </div>

//                     <button onClick={() => removeFromCart(index)}>
//                         Remove
//                     </button>
//                 </div>
//             </div>
//         ))
//       )}
//       {cartItems.length > 0 && (
//         <div className="cart-total">
//             <h2>Grand Total: ₹{totalAmount}</h2>
//             {/* <button>proceed to checkout</button> */}
//             <Link to="/checkout">
//                 <button>Proceed to Checkout</button>
//             </Link>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cart;




import "./Cart.css";
import { Link } from "react-router-dom";

function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const totalAmount = cartItems.reduce(
    (total, item) => total + Number(item.subtotal || 0),
    0
  );

  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img
              src={
                item.product.image
                  ? `http://127.0.0.1:8000${item.product.image}`
                  : ""
              }
              alt={item.product.name}
              width="100"
            />

            <div className="cart-item-details">
              <h3>{item.product.name}</h3>

              <p>
                Price: ₹
                {Number(item.product.price).toLocaleString("en-IN")}
              </p>

              {item.selected_size && (
                <p>Size: {item.selected_size}</p>
              )}

              <div className="quantity-controls">
                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <p>
                Subtotal: ₹
                {Number(item.subtotal).toLocaleString("en-IN")}
              </p>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {cartItems.length > 0 && (
        <div className="cart-total">
          <h2>
            Grand Total: ₹
            {totalAmount.toLocaleString("en-IN")}
          </h2>

          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default Cart;
