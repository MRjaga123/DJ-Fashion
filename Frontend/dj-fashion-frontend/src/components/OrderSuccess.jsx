import { useLocation, useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const order = state?.order;

  if (!order) {
    return (
      <div className="order-success">
        <h2>No order details found.</h2>
        <button onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="order-success">
      <h1>🎉 Order Placed Successfully!</h1>
      <p>Thank you for shopping with DJ Fashion.</p>

      <div className="order-details">
        <h2>Order Details</h2>

        <p><strong>Order ID:</strong> #{order.id}</p>
        <p><strong>Name:</strong> {order.full_name}</p>
        <p><strong>Order Status:</strong> {order.order_status}</p>
        <p><strong>Payment:</strong> {order.payment_method}</p>
        <p><strong>Payment Status:</strong> {order.payment_status}</p>

        <h3>Delivery Address</h3>
        <p>{order.address}</p>
        <p>
          {order.city}, {order.state} - {order.pincode}
        </p>

        <h3>Purchased Products</h3>

        {order.items?.map((item) => (
          <div key={item.id} className="order-item">
            <p><strong>{item.product_name}</strong></p>
            <p>Size: {item.selected_size || "N/A"}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Price: ₹{Number(item.price).toLocaleString("en-IN")}</p>
            <p>Subtotal: ₹{Number(item.subtotal).toLocaleString("en-IN")}</p>
          </div>
        ))}

        <h2>
          Total: ₹{Number(order.total_amount).toLocaleString("en-IN")}
        </h2>
      </div>

      <button onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderSuccess;




// import { Link, useLocation } from "react-router-dom";
// import "./OrderSuccess.css";

// function OrderSuccess() {
//   const location = useLocation();
//   const order = location.state;

//   // Handle someone opening this page directly
//   if (!order) {
//     return (
//       <div className="order-success">
//         <h2>No order details found</h2>
//         <Link to="/">Go to Home</Link>
//       </div>
//     );
//   }

//   const { customer, items, total } = order;

//   return (
//     <div className="order-success">
//       <div className="success-icon">✓</div>

//       <h1>Order Placed Successfully!</h1>
//       <p>Thank you for shopping with DJ Fashion.</p>

//       <div className="order-details">
//         <h2>Delivery Details</h2>

//         <p><strong>Name:</strong> {customer.name}</p>
//         <p><strong>Email:</strong> {customer.email}</p>
//         <p><strong>Phone:</strong> {customer.phone}</p>
//         <p><strong>Address:</strong> {customer.address}</p>
//         <p>
//           <strong>Location:</strong>{" "}
//           {customer.city}, {customer.state} - {customer.pincode}
//         </p>
//         <p><strong>Payment:</strong> Cash on Delivery</p>

//         <hr />

//         <h2>Order Summary</h2>

//         {items.map((item, index) => (
//           <div className="success-item" key={index}>
//             <span>{item.name} × {item.quantity}</span>
//             <span>₹{item.price * item.quantity}</span>
//           </div>
//         ))}

//         <hr />

//         <h2 className="success-total">Total: ₹{total}</h2>
//       </div>

//       <Link to="/" className="continue-shopping">
//         Continue Shopping
//       </Link>
//     </div>
//   );
// }

// export default OrderSuccess;