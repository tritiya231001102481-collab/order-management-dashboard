
import React from "react";

import {
  Card,
  Typography,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import {
  pieData,
  statusColors,
} from "../data/orders";

function OrderPieChart() {
  return (
    <Card sx={{ p: 3, borderRadius: 3, height: "100%" }}>
      <Typography variant="h6" mb={3}>
        Order Status
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label
          >
            {pieData.map((entry) => (
              <Cell
                key={entry.name}
                fill={statusColors[entry.name]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}

export default OrderPieChart;
