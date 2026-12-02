// import { useEffect, useState } from "react";
// import {
//   getAddresses,
//   addAddress,
//   updateAddress,
//   deleteAddress,
// } from "../services/addressService";

// function AddressBook() {
//   const emptyForm = {
//     full_name: "",
//     email: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     is_default: false,
//   };

//   const [addresses, setAddresses] = useState([]);
//   const [formData, setFormData] = useState(emptyForm);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const loadAddresses = async () => {
//     try {
//       const data = await getAddresses();
//       setAddresses(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!localStorage.getItem("token")) {
//       setError("Please login to manage your addresses.");
//       setLoading(false);
//       return;
//     }

//     loadAddresses();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       if (editingId) {
//         await updateAddress(editingId, formData);
//       } else {
//         await addAddress(formData);
//       }

//       setFormData(emptyForm);
//       setEditingId(null);
//       await loadAddresses();
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleEdit = (address) => {
//     setFormData({
//       full_name: address.full_name,
//       email: address.email,
//       phone: address.phone,
//       address: address.address,
//       city: address.city,
//       state: address.state,
//       pincode: address.pincode,
//       is_default: address.is_default,
//     });

//     setEditingId(address.id);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this address?")) return;

//     try {
//       await deleteAddress(id);
//       await loadAddresses();
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   if (loading) return <h2>Loading addresses...</h2>;

//   return (
//     <div className="address-book">
//       <h1>My Addresses</h1>

//       <form onSubmit={handleSubmit}>
//         <h2>{editingId ? "Edit Address" : "Add New Address"}</h2>

//         <input name="full_name" placeholder="Full Name"
//           value={formData.full_name} onChange={handleChange} required />

//         <input name="email" type="email" placeholder="Email"
//           value={formData.email} onChange={handleChange} required />

//         <input name="phone" placeholder="Phone Number"
//           value={formData.phone} onChange={handleChange} required />

//         <textarea name="address" placeholder="Full Address"
//           value={formData.address} onChange={handleChange} required />

//         <input name="city" placeholder="City"
//           value={formData.city} onChange={handleChange} required />

//         <input name="state" placeholder="State"
//           value={formData.state} onChange={handleChange} required />

//         <input name="pincode" placeholder="PIN Code"
//           value={formData.pincode} onChange={handleChange} required />

//         <label>
//           <input
//             type="checkbox"
//             name="is_default"
//             checked={formData.is_default}
//             onChange={handleChange}
//           />
//           Set as default address
//         </label>

//         <button type="submit">
//           {editingId ? "Update Address" : "Save Address"}
//         </button>

//         {editingId && (
//           <button
//             type="button"
//             onClick={() => {
//               setFormData(emptyForm);
//               setEditingId(null);
//             }}
//           >
//             Cancel Edit
//           </button>
//         )}
//       </form>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <h2>Saved Addresses</h2>

//       {addresses.length === 0 ? (
//         <p>No saved addresses yet.</p>
//       ) : (
//         addresses.map((item) => (
//           <div key={item.id} className="address-card">
//             <h3>{item.full_name}</h3>
//             <p>{item.phone}</p>
//             <p>{item.email}</p>
//             <p>{item.address}</p>
//             <p>{item.city}, {item.state} - {item.pincode}</p>

//             {item.is_default && <strong>Default Address</strong>}

//             <div>
//               <button onClick={() => handleEdit(item)}>Edit</button>
//               <button onClick={() => handleDelete(item.id)}>Delete</button>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default AddressBook;






import { useEffect, useState } from "react";
import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
} from "../services/addressService";
import { MapPin, Plus, Pencil, Trash2, X } from "lucide-react";
import "./AddressBook.css";

function AddressBook() {
  const emptyForm = {
    full_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    is_default: false,
  };

  const [addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadAddresses = async () => {
    try {
      const data = await getAddresses();
      setAddresses(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      setError("Please login to manage your addresses.");
      setLoading(false);
      return;
    }

    loadAddresses();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    // setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      if (editingId) {
        await updateAddress(editingId, formData);
        setMessage("Address updated successfully.");
      } else {
        await addAddress(formData);
        setMessage("Address saved successfully.");
      }

      resetForm();
      await loadAddresses();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (address) => {
    setFormData({
      full_name: address.full_name,
      email: address.email,
      phone: address.phone,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      is_default: address.is_default,
    });

    setEditingId(address.id);
    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await deleteAddress(id);
      setMessage("Address deleted successfully.");
      await loadAddresses();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="address-loading">Loading your addresses...</div>;
  }

  return (
    <main className="address-book">
      <div className="address-header">
        <span>MY ACCOUNT / ADDRESSES</span>
        <h1>My Addresses</h1>
        <p>Manage your delivery addresses for a smoother shopping experience.</p>
      </div>

      {error && <div className="address-error">{error}</div>}
      {message && <div className="address-success">{message}</div>}

      <div className="address-layout">
        <section className="address-form-card">
          <h2>{editingId ? "Edit Address" : "Add New Address"}</h2>

          <form className="address-form" onSubmit={handleSubmit}>
            <div>
              <label>Full Name</label>
              <input
                name="full_name"
                placeholder="Enter full name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Phone Number</label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Full Address</label>
              <textarea
                name="address"
                placeholder="House number, street, area..."
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div>
                <label>City</label>
                <input
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>State</label>
                <input
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label>PIN Code</label>
              <input
                name="pincode"
                placeholder="PIN Code"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </div>

            <label className="default-checkbox">
              <input
                type="checkbox"
                name="is_default"
                checked={formData.is_default}
                onChange={handleChange}
              />
              Set as default address
            </label>

            <div className="address-actions">
              <button
                type="submit"
                className="address-primary-btn"
                disabled={saving}
              >
                <Plus size={16} />
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Address"
                    : "Save Address"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="address-secondary-btn"
                  onClick={resetForm}
                >
                  <X size={16} /> Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="address-list-card">
          <h2>Saved Addresses ({addresses.length})</h2>

          {addresses.length === 0 ? (
            <div className="address-empty">
              <MapPin size={36} />
              <h3>No saved addresses</h3>
              <p>Add your first delivery address using the form.</p>
            </div>
          ) : (
            addresses.map((item) => (
              <article className="address-card" key={item.id}>
                <div className="address-card-top">
                  <h3>{item.full_name}</h3>

                  {item.is_default && (
                    <span className="default-badge">DEFAULT ADDRESS</span>
                  )}
                </div>

                <p>{item.phone}</p>
                <p>{item.email}</p>
                <p>{item.address}</p>
                <p>{item.city}, {item.state} - {item.pincode}</p>

                <div className="address-card-actions">
                  <button
                    className="address-edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    <Pencil size={14} /> Edit
                  </button>

                  <button
                    className="address-delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}

export default AddressBook;
