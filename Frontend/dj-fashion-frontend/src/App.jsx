
import './App.css';

import CategoryNav from './components/CategoryNav';
import ProductGrid from './components/ProductGrid';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Login from './Login_Register/Login';
import Register from './Login_Register/Register';
import Checkout from './components/Checkout';
import OrderSuccess from './components/OrderSuccess';
import Sidebar from './components/Sidebar';

import DJFashion from './assets/DJFashionMonkey.png';

import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom';

import { useEffect, useState } from 'react';

import { getProducts } from './services/productService';

import {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem
} from './services/cartService';

import MyOrders from "./components/MyOrders";
import AddressBook from "./components/AddressBook";
import Profile from "./components/Profile";
import Wishlist from "./components/Wishlist";
import AdminDashboard from "./components/AdminDashboard";


function Header({ searchTerm, setSearchTerm, cartCount }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <header className="site-header">

        <div className="header-left">
          <button
            className="menu-button"
            aria-label="Open menu"
            aria-expanded={isSidebarOpen}
            onClick={() => setIsSidebarOpen(true)}
          >
            <img src={DJFashion} alt="DJ Fashion menu" />
          </button>

          <Link className="brand" to="/">
            DJ <span>FASHION</span>
          </Link>
        </div>

        <div className="header-search">
          <input
            className="search-input"
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <nav className="header-nav">
          <Link className="login-button" to="/login">
            ♙ Login
          </Link>

          <Link to="/my-orders">My Orders</Link>
          <Link to="/my-addresses">Addresses</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/wishlist">Wishlist</Link>

          <Link className="cart-button" to="/cart">
            🛒 Cart <span className="cart-count">{cartCount}</span>
          </Link>
        </nav>

      </header>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </>
  );
}


function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [ordering, setOrdering] = useState("");
  const [page, setPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  // Fetch products
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts({
          search: searchTerm,
          category: selectedCategory,
          ordering,
          page,
        });

        if (!isMounted) return;

        const updatedProducts = (data.results || []).map((product) => ({
          ...product,
          image: product.image
            ? product.image.startsWith("http")
              ? product.image
              : `http://127.0.0.1:8000${product.image}`
            : "",
        }));

        setProducts(updatedProducts);
        setTotalProducts(data.count || 0);
        setHasNext(Boolean(data.next));
        setHasPrevious(Boolean(data.previous));

      } catch (err) {
        if (isMounted) {
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [searchTerm, selectedCategory, ordering, page]);


  // Reset pagination
  const handleSearch = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    setPage(1);
  };

  const handleOrdering = (value) => {
    setOrdering(value);
    setPage(1);
  };


  // Load cart
  const loadCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems([]);
      return;
    }

    try {
      const data = await getCart();
      setCartItems(data);
    } catch (error) {
      console.error("Cart loading error:", error);
    }
  };

  useEffect(() => {
    loadCart();
  }, [location.pathname]);


  // Add to cart
  const addToCart = async (product, size, quantity = 1) => {
    if (!localStorage.getItem("token")) {
      alert("Please login before adding products to your cart.");
      navigate("/login");
      return;
    }

    try {
      await addCartItem(product.id, size, quantity);
      await loadCart();
      alert("Product added to cart!");
    } catch (error) {
      alert(error.message);
    }
  };


  // Remove from cart
  const removeFromCart = async (itemId) => {
    try {
      await removeCartItem(itemId);
      await loadCart();
    } catch (error) {
      alert(error.message);
    }
  };


  // Update cart quantity
  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await updateCartItem(itemId, newQuantity);
      await loadCart();
    } catch (error) {
      alert(error.message);
    }
  };


  return (
    <Routes>

      <Route
        path="/"
        element={
          <div className="app">

            <Header
              searchTerm={searchTerm}
              setSearchTerm={handleSearch}
              cartCount={cartItems.reduce(
                (total, item) => total + item.quantity,
                0
              )}
            />

            <CategoryNav
              selectedCategory={selectedCategory}
              setSelectedCategory={handleCategory}
            />

            <main>

              <section className="home-content">
                <div className="hero-content">
                  <p className="hero-label">THE DJ FASHION COLLECTION</p>

                  <h1>
                    STYLE THAT
                    <span> SPEAKS.</span>
                  </h1>

                  <p className="hero-description">
                    Discover clothing, footwear and accessories
                    designed for the modern man.
                  </p>

                  <a href="#products" className="hero-button">
                    EXPLORE COLLECTION
                    <span> → </span>
                  </a>
                </div>

                <div className="hero-decoration">
                  <span>DJ</span>
                  <span>FASHION</span>
                </div>
              </section>

              <section className="products-section" id="products">

                <div className="section-heading">
                  <p className="section-label">FIND YOUR STYLE</p>
                  <h2>OUR COLLECTION</h2>
                  <div className="heading-line"></div>
                </div>

                {loading ? (
                  <div className="page-message">
                    <div className="loading-spinner"></div>
                    <p>Loading products...</p>
                  </div>
                ) : error ? (
                  <div className="page-message error-message">
                    <p>{error}</p>
                    <button onClick={() => setPage((current) => current)}>
                      Try Again
                    </button>
                  </div>
                ) : (
                  <ProductGrid
                    products={products}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={handleCategory}
                    searchTerm={searchTerm}
                    ordering={ordering}
                    setOrdering={handleOrdering}
                    totalProducts={totalProducts}
                    page={page}
                    setPage={setPage}
                    hasNext={hasNext}
                    hasPrevious={hasPrevious}
                  />
                )}

              </section>

            </main>

            <footer className="site-footer">
              <h2>DJ FASHION</h2>
              <p>STYLE THAT SPEAKS.</p>
              <span>© {new Date().getFullYear()} DJ Fashion. All rights reserved.</span>
            </footer>

          </div>
        }
      />

      <Route
        path="/products/:id"
        element={<ProductDetails addToCart={addToCart} />}
      />

      <Route
        path="/cart"
        element={
          <Cart
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/checkout"
        element={<Checkout cartItems={cartItems} />}
      />

      <Route path="/order-success" element={<OrderSuccess />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route path="/my-addresses" element={<AddressBook />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/wishlist" element={<Wishlist />} />

      <Route
        path="/admin-dashboard"
        element={<AdminDashboard />}
      />

    </Routes>
  );
}

export default App;







// function App() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [selectedCategory, setSelectedCategory] = useState('ALL');
//   const [searchTerm, setSearchTerm] = useState("");

//   const [cartItems, setCartItems] = useState([]);

//   // Load products from Django
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const data = await getProducts();

//         const updatedProducts = data.map((product) => ({
//           ...product,
//           image: product.image
//             ? `http://127.0.0.1:8000${product.image}`
//             : "",
//         }));

//         setProducts(updatedProducts);

//       } catch (error) {
//         setError("Unable to load products. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);


//   // Load logged-in user's cart
//   const loadCart = async () => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       setCartItems([]);
//       return;
//     }

//     try {
//       const data = await getCart();
//       setCartItems(data);
//     } catch (error) {
//       console.error("Cart loading error:", error);
//     }
//   };


//   // Reload cart when navigating, especially after login
//   useEffect(() => {
//     loadCart();
//   }, [location.pathname]);


//   // Add product to database cart
//   const addToCart = async (product, size) => {
//     if (!localStorage.getItem("token")) {
//       alert("Please login before adding products to your cart.");
//       navigate("/login");
//       return;
//     }

//     try {
//       await addCartItem(product.id, size, 1);

//       await loadCart();

//       alert("Product added to cart!");

//     } catch (error) {
//       alert(error.message);
//     }
//   };


//   // Remove product from database cart
//   const removeFromCart = async (itemId) => {
//     try {
//       await removeCartItem(itemId);
//       await loadCart();
//     } catch (error) {
//       alert(error.message);
//     }
//   };


//   // Update quantity in database cart
//   const updateQuantity = async (itemId, newQuantity) => {
//     if (newQuantity < 1) return;

//     try {
//       await updateCartItem(itemId, newQuantity);
//       await loadCart();
//     } catch (error) {
//       alert(error.message);
//     }
//   };


//   return (
//     <Routes>

//       <Route
//         path="/"
//         element={
//           <div className="app">

//             <Header
//               searchTerm={searchTerm}
//               setSearchTerm={setSearchTerm}
//               cartCount={cartItems.reduce(
//                 (total, item) => total + item.quantity,
//                 0
//               )}
//             />

//             <CategoryNav
//               selectedCategory={selectedCategory}
//               setSelectedCategory={setSelectedCategory}
//             />

//             <main className="home-content">
//               <p>MEN'S FASHION</p>
//               <h1>STYLE THAT SPEAKS.</h1>
//               <p>Clothing, footwear and accessories for men.</p>
//             </main>

//             {loading ? (
//               <p>Loading products...</p>
//             ) : error ? (
//               <p>{error}</p>
//             ) : (
//               <ProductGrid
//                 products={products}
//                 selectedCategory={selectedCategory}
//                 setSelectedCategory={setSelectedCategory}
//                 searchTerm={searchTerm}
//               />
//             )}

//           </div>
//         }
//       />

//       <Route
//         path="/products/:id"
//         element={
//           <ProductDetails addToCart={addToCart} />
//         }
//       />

//       <Route
//         path="/cart"
//         element={
//           <Cart
//             cartItems={cartItems}
//             removeFromCart={removeFromCart}
//             updateQuantity={updateQuantity}
//           />
//         }
//       />

//       <Route path="/login" element={<Login />} />

//       <Route path="/register" element={<Register />} />

//       <Route
//         path="/checkout"
//         element={<Checkout cartItems={cartItems} />}
//       />

//       <Route
//         path="/order-success"
//         element={<OrderSuccess />}
//       />

//       <Route path="/my-orders" element={<MyOrders />} />

//       <Route path="/my-addresses" element={<AddressBook />} />

//       <Route path="/profile" element={<Profile />} />
//       <Route path="/wishlist" element={<Wishlist />} />

//       <Route
//         path="/admin-dashboard"
//         element={<AdminDashboard />}
//       />

//     </Routes>
//   );
// }

// export default App;





// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'

// import './App.css'
// import CategoryNav from './components/CategoryNav'
// import ProductGrid from './components/ProductGrid'
// // import { useState } from 'react'

// import { Routes, Route } from "react-router-dom";
// import ProductDetails from "./components/ProductDetails";

// import Cart from './components/Cart'

// import { useNavigate } from 'react-router-dom'

// import Login from './Login_Register/Login'
// import Register from './Login_Register/Register'

// import { Link } from "react-router-dom";

// import Checkout from "./components/Checkout";

// import OrderSuccess from "./components/OrderSuccess";

// import DJFashion  from "./assets/DJFashionMonkey.png"
// import Sidebar from './components/Sidebar'

// import { useEffect, useState } from 'react'
// import { getProducts } from './services/productService'


// function Header({ searchTerm, setSearchTerm, cartCount}) {
//   const navigate = useNavigate();

//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   return (
//     <>
//       <header className="site-header">
//         {/* <button className="menu-button" aria-label="Open menu">
//           ☰
//         </button> */}
//         <button className="menu-button" aria-label="Open menu" onClick={() => setIsSidebarOpen(true)}>
//           <img 
//             src={DJFashion}   // path to your image file
//             alt="Menu" 
//             width="100" 
//             height="100" 
//           />
//         </button>


//         <a className="brand" href="/">
//           DJ FASHION
//         </a>

//         <nav className="header-actions" aria-label="Main actions">
//           {/* <button className="search-button">SEARCH</button>  */}
//           <input
//             className="search-input"
//             type="search"
//             placeholder="Search products"
//             aria-label="Search products"
//             value={searchTerm}
//             onChange={(event) => setSearchTerm(event.target.value)}
//           />
//           {/* <button className="login-button">♙ LOG IN</button> */}
//           {/* <Link to="/login">♙Login</Link>
//           <button className="cart-button" aria-label="Shopping bag" onClick={() => navigate("/cart")}>
//             🛒<span>{cartCount}</span>
//           </button>*/}
//         </nav>
//         <nav className="header-nav">
//           {/* <Link to="/">Home</Link> */}
//           <Link className="login-button"  to="/login">♙Login</Link>
//           <Link className='cart-button' to="/cart">🛒 Cart ({cartCount})</Link>
//         </nav>
//       </header>
//       <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
//     </>
//   );
// }

// function App() {
//   // 
//   const[products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [selectedCategory,setSelectedCategory]=useState('ALL');
//   const [searchTerm, setSearchTerm] = useState("");
//   const [cartItems, setCartItems] = useState([]);
//   console.log("Current cart items:", cartItems);
//   const addToCart = (product, size) => {
//     console.log("Product received:", product);
//     console.log("Selected size:", size);
//     const newItem = {
//       ...product,
//       selectedSize: size,
//       quantity: 1,
//     };

//     setCartItems((previousItems) => [...previousItems, newItem]);
//       // console.log("Updated cart:", updatedItems);
//       // return updatedItems;
//     }
//   const removeFromCart = (index) => {
//     setCartItems((previousItems) =>
//       previousItems.filter((_, i) => i !== index)
//     );
//   };
//   const updateQuantity = (index, change) => {
//     setCartItems((previousItems) =>
//       previousItems.map((item, i) =>
//         i === index
//           ? {
//               ...item,
//               quantity: Math.max(1, item.quantity + change),
//             }
//           : item
//       )
//     );
//   };

//   // 
//   // useEffect(() => {
//   //   const fetchProducts = async () => {
//   //     try {
//   //       const data = await getProducts();

//   //       setProducts(
//   //         data.filter((product) => product.is_active)
//   //       );
//   //     } catch (error) {
//   //       setApiError(error.message);
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchProducts();
//   // }, []);
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const data = await getProducts();

//         const updatedProducts = data.map((product) => ({
//           ...product,
//           image: product.image
//             ? `http://127.0.0.1:8000${product.image}`
//             : "",
//         }));

//         setProducts(updatedProducts);
//       } catch (error) {
//         setError("Unable to load products. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);


//   return (
//     <Routes>
//       <Route
//         path='/'
//         element={
//           <div className="app">
//             <Header 
//             searchTerm={searchTerm}
//             setSearchTerm={setSearchTerm}
//             cartCount={cartItems.length}
//             />

//             <CategoryNav 
//             selectedCategory={selectedCategory}
//             setSelectedCategory={setSelectedCategory}
//             />

//             <main className="home-content">
//               <p>MEN'S FASHION</p>
//               <h1>STYLE THAT SPEAKS.</h1>
//               <p>Clothing, footwear and accessories for men.</p>
//             </main>

//             {/* <ProductGrid 
//               products={products}
//               selectedCategory={selectedCategory}
//               setSelectedCategory={setSelectedCategory}
//               searchTerm={searchTerm}
//             /> */}
//             {loading ? (
//               <p>Loading products...</p>
//             ) : error ? (
//               <p>{error}</p>
//             ) : (
//               <ProductGrid
//                 products={products}
//                 selectedCategory={selectedCategory}
//                 setSelectedCategory={setSelectedCategory}
//                 searchTerm={searchTerm}
//               />
//             )}

//           </div>
//         }
//       />
//       <Route
//         path="/products/:id"
//         element={<ProductDetails addToCart={addToCart} />}
//       />
//       <Route 
//         path="/cart"
//         element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} updateQuantity={updateQuantity}/>}
//       />

//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       <Route
//         path="/checkout"
//         element={<Checkout cartItems={cartItems} />}
//       />
//       <Route path="/order-success" element={<OrderSuccess />} />
//     </Routes>
//   );
// }

// export default App;




// function App() {
//   return (
//     <div>
//       <h1>Welcome to DJ Fashion</h1>
//       <p>Your e-commerce frontend is live!</p>
//     </div>
//   );
// }
// export default App;

