
import React from "react";

import {
  Card,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Chip,
} from "@mui/material";

import { statusColors } from "../data/orders";

function RecentOrders({ orders }) {
  return (
    <Card sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h6" mb={2}>
        Recent Orders
      </Typography>

      <TableContainer>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>

                <TableCell>{order.id}</TableCell>

                <TableCell>{order.customer}</TableCell>

                <TableCell>{order.category}</TableCell>

                <TableCell>{order.date}</TableCell>

                <TableCell>
                  ₹{order.amount.toLocaleString("en-IN")}
                </TableCell>

                <TableCell>
                  <Chip
                    label={order.status}
                    size="small"
                    sx={{
                      backgroundColor: statusColors[order.status],
                      color: "#fff",
                      fontWeight: "bold",
                    }}
                  />
                </TableCell>

              </TableRow>
            ))}

            {orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No orders found
                </TableCell>
              </TableRow>
            )}

          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}

export default RecentOrders;
