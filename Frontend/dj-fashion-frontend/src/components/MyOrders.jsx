
import { useEffect, useState } from "react";
import { getMyOrders } from "../services/myOrdersService";
import { cancelOrder } from "../services/orderService";
import { useNavigate } from "react-router-dom";

import "./MyOrders.css";

const orderSteps = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
];

function OrderTracking({ status }) {
  const currentStatus = (status || "").toUpperCase();

  if (currentStatus === "CANCELLED") {
    return (
      <div className="tracking-cancelled">
        <span className="tracking-cancelled-icon">✕</span>
        <div>
          <strong>Order Cancelled</strong>
          <p>This order has been cancelled.</p>
        </div>
      </div>
    );
  }

  const currentIndex = orderSteps.indexOf(currentStatus);

  return (
    <div className="order-tracking">
      <h3>Order Tracking</h3>

      <div className="tracking-timeline">
        {orderSteps.map((step, index) => {
          let stepClass = "upcoming";

          if (currentIndex !== -1 && index < currentIndex) {
            stepClass = "completed";
          } else if (index === currentIndex) {
            stepClass = "current";
          }

          return (
            <div
              className={`tracking-step ${stepClass}`}
              key={step}
            >
              <div className="tracking-circle">
                {stepClass === "completed" ? "✓" : index + 1}
              </div>

              <div className="tracking-step-label">
                {step.charAt(0) + step.slice(1).toLowerCase()}
              </div>

              {index !== orderSteps.length - 1 && (
                <div
                  className={`tracking-line ${
                    index < currentIndex ? "completed-line" : ""
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <p className="tracking-message">
        {currentIndex === 0 && "Your order has been placed successfully."}
        {currentIndex === 1 && "Your order has been confirmed."}
        {currentIndex === 2 && "Your order has been shipped and is on its way."}
        {currentIndex === 3 && "Your order has been delivered successfully."}
        {currentIndex === -1 && "Order status: " + currentStatus}
      </p>
    </div>
  );
}

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const loadOrders = async () => {
    try {
      const data = await getMyOrders();
      setOrders(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      setError("Please login to view your orders.");
      setLoading(false);
      return;
    }

    loadOrders();
  }, []);

  const handleCancel = async (orderId) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel Order #${orderId}?`
    );

    if (!confirmed) return;

    setCancellingId(orderId);
    setError("");

    try {
      await cancelOrder(orderId);
      await loadOrders();
      alert("Order cancelled successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <h2>Loading your orders...</h2>;
  }

  if (!localStorage.getItem("token")) {
    return (
      <div className="my-orders">
        <h2>Please login to view your orders.</h2>
        <button onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="my-orders">
      <h1>My Orders</h1>

      {error && <p className="order-error">{error}</p>}

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="my-order-card" key={order.id}>
            <div className="order-heading">
              <h2>Order #{order.id}</h2>

              <span
                className={`order-status ${
                  (order.order_status || "").toLowerCase()
                }`}
              >
                {order.order_status}
              </span>
            </div>

            <p>
              <strong>Order Date:</strong>{" "}
              {new Date(order.created_at).toLocaleDateString("en-IN")}
            </p>

            {/* Order Tracking Timeline */}
            <OrderTracking status={order.order_status} />

            <p>
              <strong>Payment:</strong> {order.payment_method}
            </p>

            <p>
              <strong>Payment Status:</strong> {order.payment_status}
            </p>

            <h3>Delivery Address</h3>

            <p>{order.full_name}</p>
            <p>{order.address}</p>
            <p>
              {order.city}, {order.state} - {order.pincode}
            </p>

            <h3>Products</h3>

            {(order.items || []).map((item) => (
              <div className="my-order-item" key={item.id}>
                <p>
                  <strong>{item.product_name}</strong>
                </p>
                <p>Size: {item.selected_size || "N/A"}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Subtotal: ₹
                  {Number(item.subtotal).toLocaleString("en-IN")}
                </p>
              </div>
            ))}

            <h3>
              Total: ₹
              {Number(order.total_amount).toLocaleString("en-IN")}
            </h3>

            {["PENDING", "CONFIRMED"].includes(order.order_status) && (
              <button
                className="cancel-order-button"
                onClick={() => handleCancel(order.id)}
                disabled={cancellingId === order.id}
              >
                {cancellingId === order.id
                  ? "Cancelling..."
                  : "Cancel Order"}
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;




// import { useEffect, useState } from "react";
// import { getMyOrders } from "../services/myOrdersService";

// function MyOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const loadOrders = async () => {
//       try {
//         if (!localStorage.getItem("token")) {
//           setError("Please login to view your orders.");
//           return;
//         }

//         const data = await getMyOrders();
//         setOrders(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadOrders();
//   }, []);

//   if (loading) return <h2>Loading your orders...</h2>;

//   if (error) return <h2>{error}</h2>;

//   return (
//     <div className="my-orders">
//       <h1>My Orders</h1>

//       {orders.length === 0 ? (
//         <p>You haven't placed any orders yet.</p>
//       ) : (
//         orders.map((order) => (
//           <div className="my-order-card" key={order.id}>
//             <h2>Order #{order.id}</h2>

//             <p>Status: {order.order_status}</p>
//             <p>Payment: {order.payment_method}</p>
//             <p>
//               Date: {new Date(order.created_at).toLocaleDateString()}
//             </p>

//             <h3>Products</h3>

//             {order.items.map((item) => (
//               <div key={item.id}>
//                 <p>{item.product_name}</p>
//                 <p>Size: {item.selected_size || "N/A"}</p>
//                 <p>Quantity: {item.quantity}</p>
//                 <p>
//                   Subtotal: ₹
//                   {Number(item.subtotal).toLocaleString("en-IN")}
//                 </p>
//               </div>
//             ))}

//             <h3>
//               Total: ₹
//               {Number(order.total_amount).toLocaleString("en-IN")}
//             </h3>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default MyOrders;