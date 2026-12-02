import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../services/orderService";
import "./Checkout.css";

import { getAddresses } from "../services/addressService";

function Checkout({ cartItems }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "COD",
  });

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Calculate total from database cart response
  const totalAmount = cartItems.reduce(
    (total, item) => total + Number(item.subtotal || 0),
    0
  );

  useEffect(() => {
    const loadSavedAddresses = async () => {
      if (!localStorage.getItem("token")) return;
      try {
        const data = await getAddresses();
        setSavedAddresses(data);
        const defaultAddress = data.find(
          (item) => item.is_default
        );
        if (defaultAddress) {
          setSelectedAddressId(String(defaultAddress.id));
          setFormData((previous) => ({
            ...previous,
            name: defaultAddress.full_name,
            email: defaultAddress.email,
            phone: defaultAddress.phone,
            address: defaultAddress.address,
            city: defaultAddress.city,
            state: defaultAddress.state,
            pincode: defaultAddress.pincode,
          }));
        }
      } catch (err) {
        console.error("Unable to load saved addresses:", err);
      }
    };
    loadSavedAddresses();
  }, []);

  const handleAddressSelect = (e) => {
    const addressId = e.target.value;
    setSelectedAddressId(addressId);
    const selectedAddress = savedAddresses.find(
      (item) => String(item.id) === addressId
    );
    if (!selectedAddress) return;
    setFormData((previous) => ({
      ...previous,
      name: selectedAddress.full_name,
      email: selectedAddress.email,
      phone: selectedAddress.phone,
      address: selectedAddress.address,
      city: selectedAddress.city,
      state: selectedAddress.state,
      pincode: selectedAddress.pincode,
    }));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    if (
      Object.values(formData).some(
        (value) => !String(value).trim()
      )
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!localStorage.getItem("token")) {
      alert("Please login before placing an order.");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        full_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        payment_method: formData.paymentMethod,
      };

      const response = await placeOrder(orderData);

      // Navigate only after successful database order creation
      navigate("/order-success", {
        state: {
          order: response.order,
        },
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">

        <form
          className="checkout-form"
          onSubmit={handlePlaceOrder}
        >
          <h2>Delivery Details</h2>
          {savedAddresses.length > 0 && (
            <div className="saved-address-selection">
              <label htmlFor="savedAddress">
                Select a Saved Address
              </label>

              <select
                id="savedAddress"
                value={selectedAddressId}
                onChange={handleAddressSelect}
              >
                <option value="">Choose an address</option>

                {savedAddresses.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.full_name} - {item.city}
                    {item.is_default ? " (Default)" : ""}
                  </option>
                ))}
              </select>
            </div>
          )}


          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
          />

          <input
            name="pincode"
            placeholder="PIN Code"
            value={formData.pincode}
            onChange={handleChange}
            required
          />

          <h2>Payment Method</h2>

          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="COD">Cash on Delivery</option>
          </select>

          {error && (
            <p className="checkout-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>

        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id} className="summary-item">

              <span>
                {item.product.name} × {item.quantity}
                {item.selected_size &&
                  ` (Size: ${item.selected_size})`}
              </span>

              <span>
                ₹{Number(item.subtotal).toLocaleString("en-IN")}
              </span>

            </div>
          ))}

          <hr />

          <h3>
            Total: ₹{totalAmount.toLocaleString("en-IN")}
          </h3>

        </div>

      </div>
    </div>
  );
}

export default Checkout;





// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Checkout.css";

// function Checkout({ cartItems }) {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     paymentMethod: "COD",
//   });

//   const totalAmount = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handlePlaceOrder = (e) => {
//     e.preventDefault();

//     if (cartItems.length === 0) {
//       alert("Your cart is empty");
//       navigate("/cart");
//       return;
//     }

//     if (Object.values(formData).some((value) => !value.trim())) {
//       alert("Please fill in all fields");
//       return;
//     }

//     navigate("/order-success", {
//       state: {
//         customer: formData,
//         items: cartItems,
//         total: totalAmount,
//       },
//     });
//   };

//   return (
//     <div className="checkout-page">
//       <h1>Checkout</h1>

//       <div className="checkout-container">
//         <form className="checkout-form" onSubmit={handlePlaceOrder}>
//           <h2>Delivery Details</h2>

//           <input
//             name="name"
//             placeholder="Full Name"
//             value={formData.name}
//             onChange={handleChange}
//           />

//           <input
//             name="email"
//             type="email"
//             placeholder="Email Address"
//             value={formData.email}
//             onChange={handleChange}
//           />

//           <input
//             name="phone"
//             type="tel"
//             placeholder="Phone Number"
//             value={formData.phone}
//             onChange={handleChange}
//           />

//           <textarea
//             name="address"
//             placeholder="Full Address"
//             value={formData.address}
//             onChange={handleChange}
//           />

//           <input
//             name="city"
//             placeholder="City"
//             value={formData.city}
//             onChange={handleChange}
//           />

//           <input
//             name="state"
//             placeholder="State"
//             value={formData.state}
//             onChange={handleChange}
//           />

//           <input
//             name="pincode"
//             placeholder="PIN Code"
//             value={formData.pincode}
//             onChange={handleChange}
//           />

//           <h2>Payment Method</h2>

//           <select
//             name="paymentMethod"
//             value={formData.paymentMethod}
//             onChange={handleChange}
//           >
//             <option value="COD">Cash on Delivery</option>
//           </select>

//           <button type="submit">Place Order</button>
//         </form>

//         <div className="checkout-summary">
//           <h2>Order Summary</h2>

//           {cartItems.map((item, index) => (
//             <div key={index} className="summary-item">
//               <span>
//                 {item.name} × {item.quantity}
//               </span>
//               <span>₹{item.price * item.quantity}</span>
//             </div>
//           ))}

//           <hr />

//           <h3>Total: ₹{totalAmount}</h3>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Checkout;