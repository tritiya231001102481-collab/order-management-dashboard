
import React from "react";

import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";

const menuItems = [
  { name: "Dashboard", icon: <DashboardIcon /> },
  { name: "Orders", icon: <ShoppingCartIcon /> },
  { name: "Customers", icon: <PeopleIcon /> },
  { name: "Analytics", icon: <BarChartIcon /> },
];

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          bgcolor: "#ffffff",
          borderRight: "1px solid #e2e8f0",
        },
      }}
    >
      <Toolbar />

      <List sx={{ mt: 2 }}>
        {menuItems.map((item, index) => (
          <ListItem
            key={item.name}
            sx={{
              bgcolor: index === 0 ? "#eff6ff" : "transparent",
              color: index === 0 ? "#2563eb" : "#475569",
              borderRadius: 2,
              width: "90%",
              mx: "auto",
              mb: 1,
              cursor: "pointer",
            }}
          >
            <ListItemIcon
              sx={{
                color: index === 0 ? "#2563eb" : "#64748b",
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.name} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;
