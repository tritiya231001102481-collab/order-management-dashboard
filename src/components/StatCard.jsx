
import React from "react";

import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

function StatCard({ title, value, icon, color, growth }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
        height: "100%",
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Typography color="text.secondary">
            {title}
          </Typography>

          <Box sx={{ color: color }}>
            {icon}
          </Box>
        </Box>

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ my: 2 }}
        >
          {value}
        </Typography>

        <Typography
          variant="body2"
          color="success.main"
        >
          {growth} from last month
        </Typography>
      </CardContent>
    </Card>
  );
}

export default StatCard;
