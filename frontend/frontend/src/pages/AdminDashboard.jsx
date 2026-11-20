// AdminDashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    axios
      .get("/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`
        }
      })
      .then(res => setStats(res.data));
  }, []);

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <p>Total Products: {stats.totalProducts}</p>
      <p>Total Users: {stats.totalUsers}</p>
      <p>Total Orders: {stats.totalOrders}</p>
      <p>Today's Orders: {stats.todayOrders}</p>
      <p>Today's Revenue: ₹{stats.todayRevenue}</p>
    </div>
  );
};

export default AdminDashboard;
