import { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await getDashboardData();
        setDashboard(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) return <h2>Loading dashboard...</h2>;

  if (error) {
    return <p className="dashboard-error">{error}</p>;
  }

  if (!dashboard) return null;

  const cards = [
    {
      title: "Total Customers",
      value: dashboard.total_customers,
      icon: "👥",
    },
    {
      title: "Total Products",
      value: dashboard.total_products,
      icon: "👕",
    },
    {
      title: "Total Orders",
      value: dashboard.total_orders,
      icon: "📦",
    },
    {
      title: "Total Sales",
      value: `₹${Number(dashboard.total_sales).toLocaleString("en-IN")}`,
      icon: "💰",
    },
  ];

  return (
    <div className="admin-dashboard">
      <h1>DJ Fashion Admin Dashboard</h1>
      <p>Business overview</p>

      <div className="dashboard-cards">
        {cards.map((card) => (
          <div className="dashboard-card" key={card.title}>
            <span>{card.icon}</span>
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      <section className="dashboard-section">
        <h2>Order Status</h2>

        <div className="status-list">
          {dashboard.order_status.map((item) => (
            <div key={item.order_status}>
              <span>{item.order_status}</span>
              <strong>{item.count}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Recent Orders</h2>

        {dashboard.recent_orders.length === 0 ? (
          <p>No orders available.</p>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {dashboard.recent_orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.full_name}</td>
                    <td>
                      ₹{Number(order.total_amount).toLocaleString("en-IN")}
                    </td>
                    <td>{order.order_status}</td>
                    <td>
                      {new Date(order.created_at).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <h2>Low Stock Alerts</h2>

        {dashboard.low_stock_products.length === 0 ? (
          <p>All active products have sufficient stock.</p>
        ) : (
          dashboard.low_stock_products.map((product) => (
            <div className="low-stock-item" key={product.id}>
              <span>{product.name}</span>
              <strong>{product.stock} left</strong>
            </div>
          ))
        )}
      </section>

      <a
        className="django-admin-link"
        href="http://127.0.0.1:8000/admin/"
        target="_blank"
        rel="noreferrer"
      >
        Open Django Admin
      </a>
    </div>
  );
}

export default AdminDashboard;