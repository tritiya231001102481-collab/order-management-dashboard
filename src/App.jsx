
import React, { useState } from "react";

import {
  Box,
  Grid,
  Typography,
  Toolbar,
} from "@mui/material";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import Filters from "./components/Filters";
import RevenueChart from "./components/RevenueChart";
import OrderPieChart from "./components/OrderPieChart";
import RecentOrders from "./components/RecentOrders";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";

import { orders } from "./data/orders";

function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    return (
      (category === "All" || order.category === category) &&
      (status === "All" || order.status === status) &&
      (!startDate || order.date >= startDate) &&
      (!endDate || order.date <= endDate)
    );
  });

  const totalRevenue = filteredOrders
    .filter((o) => o.status === "Completed")
    .reduce((sum, o) => sum + o.amount, 0);

  const totalSales = filteredOrders.filter(
    (o) => o.status === "Completed"
  ).length;

  const totalOrders = filteredOrders.length;

  const totalCustomers = new Set(
    filteredOrders.map((o) => o.customer)
  ).size;

  const stats = [
    {
      title: "Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: <DashboardIcon />,
      color: "#2563eb",
      growth: "12.5%",
    },
    {
      title: "Sales",
      value: totalSales,
      icon: <ShoppingBagIcon />,
      color: "#16a34a",
      growth: "8.4%",
    },
    {
      title: "Orders",
      value: totalOrders,
      icon: <ShoppingCartIcon />,
      color: "#9333ea",
      growth: "6.2%",
    },
    {
      title: "Customers",
      value: totalCustomers,
      icon: <PeopleIcon />,
      color: "#ea580c",
      growth: "15.3%",
    },
  ];

  return (
    <Box sx={{ display: "flex", bgcolor: "#f4f6fa", minHeight: "100vh" }}>

      <Navbar />

      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: "calc(100% - 240px)",
          overflow: "auto",
        }}
      >

        <Toolbar />

        {/* Header */}
        <Box mb={3}>
          <Typography variant="h4" fontWeight="bold">
            Dashboard Overview
          </Typography>

          <Typography color="text.secondary">
            Welcome to your order analytics dashboard
          </Typography>
        </Box>

        {/* Summary Cards */}
        <Grid container spacing={2} mb={3}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} lg={3} key={stat.title}>
              <StatCard {...stat} />
            </Grid>
          ))}
        </Grid>

        {/* Filters */}
        <Box mb={3}>
          <Filters
            category={category}
            setCategory={setCategory}
            status={status}
            setStatus={setStatus}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
          />
        </Box>

        {/* Charts */}
        <Grid container spacing={2} mb={3}>
          <Grid item xs={12} lg={8}>
            <RevenueChart />
          </Grid>

          <Grid item xs={12} lg={4}>
            <OrderPieChart />
          </Grid>
        </Grid>

        {/* Recent Orders */}
        <RecentOrders orders={filteredOrders} />

      </Box>
    </Box>
  );
}

export default App;
