
import React from "react";

import {
  Card,
  Typography,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { monthlyData } from "../data/orders";

function RevenueChart() {
  return (
    <Card sx={{ p: 3, borderRadius: 3, height: "100%" }}>
      <Typography variant="h6" mb={3}>
        Revenue / Sales Trend
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis yAxisId="left" />

          <YAxis
            yAxisId="right"
            orientation="right"
          />

          <Tooltip />

          <Legend />

          <Line
            yAxisId="left"
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#2563eb"
            strokeWidth={3}
          />

          <Line
            yAxisId="right"
            type="monotone"
            dataKey="sales"
            name="Sales"
            stroke="#16a34a"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

export default RevenueChart;
