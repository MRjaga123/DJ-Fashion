# DJ Fashion – Full-Stack E-Commerce Website

A modern men's fashion e-commerce web application built using **React.js, Django REST Framework, and MySQL**.

DJ Fashion provides an online shopping platform where customers can explore men's clothing, footwear, and accessories, manage their shopping carts, place orders, track deliveries, and maintain their personal accounts. It also includes an admin dashboard for monitoring products, customers, orders, sales, and stock levels.

---

## 1. Project Overview

**DJ Fashion** is a full-stack e-commerce application designed to provide a smooth and user-friendly online shopping experience.

The application follows a frontend-backend architecture:

- **Frontend:** React.js with Vite
- **Backend:** Python Django and Django REST Framework
- **Database:** MySQL
- **API Communication:** REST APIs
- **Authentication:** Token-based authentication
- **Styling:** CSS
- **Database Communication:** Django ORM

The frontend communicates with the backend through REST API endpoints. The backend processes requests, performs business logic, interacts with the MySQL database, and returns JSON responses.

### Main Objectives

- Build a responsive men's fashion shopping website.
- Provide secure user registration and login.
- Display products dynamically from the database.
- Allow customers to manage their shopping carts and wishlists.
- Support product sizes and stock management.
- Provide an order placement and tracking system.
- Allow customers to manage saved delivery addresses.
- Provide an administrative dashboard for business monitoring.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Frontend functionality |
| React.js | Frontend user interface |
| Vite | Frontend development server and build tool |
| React Router DOM | Client-side navigation |
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | REST API development |
| MySQL | Relational database |
| Django ORM | Database operations |
| Token Authentication | User authentication |
| Git | Version control |

---

## 3. Project Architecture

DJ Fashion uses a frontend-backend architecture.

```text
                    DJ FASHION
                         |
             +-----------+-----------+
             |                       |
         FRONTEND                 BACKEND
             |                       |
       React.js + Vite        Django REST Framework
             |                       |
       React Components          API Views
             |                       |
       React Services           Serializers
             |                       |
             +------ REST API -------+
                         |
                     Django ORM
                         |
                       MySQL
```

### Frontend

The React application is responsible for:

- Displaying products.
- Handling customer interactions.
- Managing navigation.
- Managing cart and wishlist interfaces.
- Displaying order and account information.
- Communicating with backend APIs.

### Backend

The Django REST Framework application is responsible for:

- Processing API requests.
- User authentication.
- Product management.
- Cart and wishlist management.
- Address and profile management.
- Order creation and cancellation.
- Stock validation and updates.
- Dashboard data generation.

### Database

MySQL stores application data, including:

- User information.
- Product information.
- Product stock.
- Cart items.
- Wishlist items.
- Saved addresses.
- Orders.
- Order items.

---

## 4. Main Features

### 4.1 Customer Features

#### Home Page

- Displays the DJ Fashion brand.
- Displays available products.
- Provides product category navigation.
- Includes product search.
- Supports product filtering and sorting.
- Provides product pagination.

#### Product Management and Browsing

Customers can:

- Browse available products.
- View individual product details.
- View product images, descriptions, prices, and sizes.
- Select available product sizes.
- Check product availability.

Product categories include:

- T-Shirts
- Shirts
- Trousers
- Footwear
- Accessories

#### User Authentication

- Customer registration.
- Customer login.
- Token-based authentication.
- Protected customer functionality.
- Logout through the authentication flow.

#### Shopping Cart

Customers can:

- Add products to the cart.
- Select product sizes.
- Update product quantities.
- Remove products from the cart.
- View individual product subtotals.
- View the total cart amount.
- Proceed to checkout.

Cart information is stored in the database for authenticated customers.

#### Wishlist

- Add products to a wishlist.
- View saved products.
- Remove products from the wishlist.
- Prevent duplicate wishlist entries for the same user and product.

#### Customer Profile

Customers can:

- View their profile information.
- Update their name.
- Update their email address.

#### Address Management

Customers can:

- Add delivery addresses.
- View saved addresses.
- Edit existing addresses.
- Delete addresses.
- Set a default delivery address.

Saved addresses can also be selected during checkout.

#### Checkout

The checkout process includes:

1. Displaying the customer's cart items.
2. Selecting a saved delivery address or entering new details.
3. Entering delivery information.
4. Selecting the payment method.
5. Reviewing the order summary.
6. Placing the order.

**Current payment method:** Cash on Delivery (COD).

Online payment integration using Razorpay is planned for future development.

#### Order Management

Customers can:

- View their previous orders.
- View order details.
- View purchased products.
- View order totals.
- Check payment information.
- Track order status.
- Cancel eligible orders.

Supported order statuses:

| Status | Description |
|---|---|
| PENDING | Order successfully placed |
| CONFIRMED | Order confirmed by the administrator |
| SHIPPED | Order dispatched |
| DELIVERED | Order successfully delivered |
| CANCELLED | Order cancelled |

Order tracking displays the order progression through a timeline.

Cancellation is supported for orders with PENDING or CONFIRMED status.

#### Order Confirmation

After successful checkout:

- An order confirmation page is displayed.
- The order ID is shown.
- Customer and delivery information is displayed.
- Purchased products are listed.
- Payment information is displayed.
- The total order amount is shown.

---

### 4.2 Admin Features

The application includes an administrative dashboard.

#### Dashboard Overview

The dashboard displays:

- Total customers.
- Total products.
- Total orders.
- Total sales.

#### Order Status Overview

Displays the number of orders under each status.

#### Recent Orders

Displays:

- Order ID.
- Customer name.
- Order amount.
- Order status.
- Order date.

#### Low Stock Alerts

Displays products with low available stock so administrators can monitor inventory.

#### Django Admin

The Django administration interface can be accessed through:

`http://127.0.0.1:8000/admin/`

Administrators can use Django Admin to manage application records and products, subject to their permissions.

---

## 5. Product Stock Management

DJ Fashion supports product stock management and size-based inventory.

Products that have sizes can maintain stock quantities for individual sizes.

For example:

| Size | Available Stock |
|---|---:|
| S | 5 |
| M | 10 |
| L | 8 |
| XL | 7 |
| **Total** | **30** |

Accessories do not require size selection.

### Stock Validation

The backend validates product availability when customers add items to their carts and when orders are placed.

During order creation:

1. The backend retrieves the customer's cart.
2. Product availability is checked.
3. Stock quantities are validated.
4. The order is created.
5. Order items are stored.
6. Product stock is reduced.
7. The cart is cleared.

The order creation process uses database transactions and product row locking to help prevent inconsistent stock updates when multiple orders are placed simultaneously.

### Stock Restoration

When an eligible order is cancelled, the corresponding product stock is restored.

---

## 6. Database Design

The application uses MySQL as its relational database.

The main database entities include:

| Entity | Description |
|---|---|
| User | Stores customer and administrator accounts |
| Product | Stores product information |
| CartItem | Stores customer cart items |
| WishlistItem | Stores customer wishlist items |
| Address | Stores customer delivery addresses |
| Order | Stores order and delivery information |
| OrderItem | Stores products included in an order |

### Relationships

- A user can have multiple cart items.
- A user can have multiple wishlist items.
- A user can save multiple delivery addresses.
- A user can place multiple orders.
- An order can contain multiple order items.
- Each cart item references a product.
- Each wishlist item references a product.
- Order items preserve product information and pricing at the time of purchase.

Django models and migrations are used to create and update database tables.

---

## 7. Project Folder Structure

The project is separated into frontend and backend directories.

```text
DJ-Fashion/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AddressBook.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── CategoryNav.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── MyOrders.jsx
│   │   │   ├── OrderSuccess.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Wishlist.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── addressService.js
│   │   │   ├── cartService.js
│   │   │   ├── dashboardService.js
│   │   │   ├── myOrdersService.js
│   │   │   ├── orderService.js
│   │   │   ├── productService.js
│   │   │   ├── profileService.js
│   │   │   └── wishlistService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── project/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── ...
│   │
│   ├── products/
│   ├── cart/
│   ├── orders/
│   ├── accounts/
│   └── ...
│
└── README.md
```

*Note: This is a representative structure. Keep your actual Django project and app names if they differ.*

---

## 8. Installation and Setup

Follow these instructions to run DJ Fashion locally.

### Prerequisites

Install the following software:

- Python 3.10 or later.
- Node.js and npm.
- MySQL Server.
- MySQL Workbench (optional).
- Visual Studio Code (recommended).
- Git (optional).

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd DJ-Fashion
```

If you already have the project locally, open its main folder in VS Code.

### Step 2: Create the MySQL Database

Open MySQL Workbench or your MySQL terminal.

Execute:

```sql
CREATE DATABASE dj_fashion;
```

Make sure MySQL Server is running.

### Step 3: Configure the Backend

Navigate to the backend folder:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Activate it on Windows Command Prompt:

```cmd
.venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

### Step 4: Configure MySQL in Django

Open the Django `settings.py` file.

Configure the database connection:

```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "dj_fashion",
        "USER": "your_mysql_username",
        "PASSWORD": "your_mysql_password",
        "HOST": "localhost",
        "PORT": "3306",
    }
}
```

Replace the username and password with your local MySQL credentials.

Do not commit real database passwords to a public repository. Use environment variables or an untracked local configuration file for secrets.

### Step 5: Run Database Migrations

Run:

```bash
python manage.py makemigrations
```

Then:

```bash
python manage.py migrate
```

This creates the required database tables.

### Step 6: Create an Administrator Account

Run:

```bash
python manage.py createsuperuser
```

Enter the required username, email address, and password.

### Step 7: Start the Backend Server

Run:

```bash
python manage.py runserver
```

Backend server:

`http://127.0.0.1:8000/`

Django Admin:

`http://127.0.0.1:8000/admin/`

### Step 8: Configure and Start the Frontend

Open another terminal.

Navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend:

`http://localhost:5173/`

The frontend and backend must both be running for the complete application to work.

---

## 9. Frontend Routes

The application uses React Router DOM for navigation.

| Route | Page | Access |
|---|---|---|
| `/` | Home Page | Public |
| `/products/:id` | Product Details | Public |
| `/cart` | Shopping Cart | Customer |
| `/login` | Login | Public |
| `/register` | Registration | Public |
| `/checkout` | Checkout | Customer |
| `/order-success` | Order Confirmation | Customer |
| `/my-orders` | My Orders | Customer |
| `/my-addresses` | Address Book | Customer |
| `/profile` | Customer Profile | Customer |
| `/wishlist` | Wishlist | Customer |
| `/admin-dashboard` | Admin Dashboard | Administrator |

---

## 10. API Integration

The React frontend communicates with Django REST Framework using HTTP requests.

The frontend service files separate API communication from React components.

Examples:

| Service | Responsibility |
|---|---|
| `productService.js` | Product retrieval |
| `cartService.js` | Cart operations |
| `orderService.js` | Order creation and cancellation |
| `myOrdersService.js` | Customer order retrieval |
| `addressService.js` | Address CRUD operations |
| `profileService.js` | Profile retrieval and updates |
| `wishlistService.js` | Wishlist operations |
| `dashboardService.js` | Admin dashboard data |

### API Request Flow

```text
React Component
       |
       v
Frontend Service
       |
       v
HTTP Request
       |
       v
Django REST Framework
       |
       v
Serializer and View
       |
       v
Django ORM
       |
       v
MySQL Database
       |
       v
JSON Response
       |
       v
React UI Update
```

The backend validates incoming requests and returns appropriate responses.

Authentication credentials are sent with protected API requests according to the backend authentication configuration.

---

## 11. Authentication and Authorization

DJ Fashion uses token-based authentication for customer operations.

After successful login:

1. The backend authenticates the user.
2. An authentication token is returned.
3. The frontend stores the token.
4. Protected requests include the token.
5. The backend validates the token before allowing access.

Administrative functionality is protected using administrator permissions, including the Django REST Framework `IsAdminUser` permission where configured.

Customers should only be able to access their own cart, wishlist, addresses, and orders.

---

## 12. Running the Application

For normal development, use two separate terminals.

**Terminal 1 – Backend**

```bash
cd backend
.venv\Scripts\activate
python manage.py runserver
```

**Terminal 2 – Frontend**

```bash
cd frontend
npm run dev
```

Open:

`http://localhost:5173/`

---

## 13. Troubleshooting

### MySQL Connection Error

Check:

- MySQL Server is running.
- Database `dj_fashion` exists.
- Database username and password are correct.
- MySQL port is correct.
- MySQL Python driver is installed.

### Frontend Cannot Connect to Backend

Check:

- Django server is running.
- API URLs are correct.
- CORS configuration allows the frontend origin.
- Authentication token is valid.
- Browser developer console for network errors.

### Products Are Not Displaying

Check:

- Products exist in the database.
- Products are active.
- Product API returns the expected JSON response.
- Product image URLs are accessible.
- Frontend service uses the correct API endpoint.

### Migration Errors

Run:

```bash
python manage.py showmigrations
python manage.py makemigrations
python manage.py migrate
```

Review migration dependencies if an error occurs. Do not delete existing migrations or database tables without understanding their impact.

### Frontend Package Errors

Run:

```bash
npm install
```

Then restart:

```bash
npm run dev
```

---

## 14. Future Enhancements

Potential future improvements include:

- Razorpay online payment integration.
- Email notifications for order confirmation and status updates.
- Improved product inventory management.
- Product reviews and ratings.
- Advanced sales analytics.
- Order invoice generation.
- Product recommendations.
- Enhanced search and filtering.
- Deployment to a production server.
- Automated testing.

These are planned enhancements, not claims about currently implemented functionality.

---

## 15. Security Considerations

For production deployment:

- Store database credentials in environment variables.
- Never publish secret keys or authentication credentials.
- Configure Django `DEBUG = False`.
- Set appropriate `ALLOWED_HOSTS`.
- Configure HTTPS.
- Restrict CORS to trusted origins.
- Validate and sanitize user input.
- Enforce authentication and authorization on protected endpoints.
- Validate product prices and stock on the backend.
- Do not trust totals or prices submitted by the frontend.
- Use secure handling for uploaded product images.
- Back up the database regularly.

---

## 16. Developer Information

**Project Name:** DJ Fashion

**Project Type:** Full-Stack E-Commerce Web Application

**Frontend:** React.js + Vite

**Backend:** Python + Django REST Framework

**Database:** MySQL

**Development Environment:** Visual Studio Code

---

## 17. Conclusion

DJ Fashion is a full-stack men's fashion e-commerce application that brings together modern frontend development, backend API development, and relational database management.

The project demonstrates practical implementation of authentication, CRUD operations, REST API integration, shopping cart management, inventory control, order processing, customer account management, and administrative dashboards.

It provides a foundation for building a complete online fashion retail platform and can be extended with additional payment, analytics, and deployment capabilities in the future.