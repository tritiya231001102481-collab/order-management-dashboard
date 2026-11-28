
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        bgcolor: "#ffffff",
        color: "#1e293b",
        zIndex: 1201,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold">
          Order Management
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <NotificationsIcon />

          <Avatar sx={{ bgcolor: "#2563eb" }}>
            A
          </Avatar>

          <Typography fontWeight="medium">
            Admin
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
