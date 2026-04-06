import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admin.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Admin() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔐 CHECK LOGIN + FETCH DATA
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      toast.warning("Please login first ⚠️");
      navigate("/login");
      return;
    }

    fetch("http://localhost:8080/api/dashboard", {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
      .then(res => {
        if (res.status === 401 || res.status === 403) {
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        toast.error("Session expired. Please login again ❌");
        localStorage.removeItem("token");
        navigate("/login");
      });

  }, [navigate]);

  // 🔐 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully 👋");
    navigate("/login");
  };

  // 🔄 LOADING UI
  if (loading) {
    return (
      <div className="loader">
        <h2>Loading Dashboard... ⏳</h2>
      </div>
    );
  }

  // 📊 Chart Data
  const chartData = [
    { name: "Total", value: data.totalMessages },
    { name: "Today", value: data.todayMessages }
  ];

  return (
    <div className="admin-container">

      {/* 🔥 HEADER */}
      <div className="admin-header">
        <h1>📊 Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout 🚪
        </button>
      </div>

      {/* 🔥 STATS */}
      <div className="cards">

        <div className="card">
          <h2>{data.totalMessages}</h2>
          <p>Total Messages</p>
        </div>

        <div className="card">
          <h2>{data.todayMessages}</h2>
          <p>Today's Messages</p>
        </div>

      </div>

      {/* 🔥 CHART */}
      <div className="chart">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Bar dataKey="value" fill="#a855f7" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 LATEST MESSAGES */}
      <h2>Latest Messages</h2>

      <div className="messages">
        {data.latestMessages.map((msg) => (
          <div className="message-card" key={msg.id}>
            <h4>{msg.name}</h4>
            <p>{msg.email}</p>
            <p>{msg.message}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Admin;