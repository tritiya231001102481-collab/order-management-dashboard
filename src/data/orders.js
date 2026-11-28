
export const orders = [
  {
    id: "ORD-1001",
    customer: "Rahul Sharma",
    category: "Electronics",
    date: "2026-07-01",
    amount: 2500,
    status: "Completed",
  },
  {
    id: "ORD-1002",
    customer: "Priya Das",
    category: "Fashion",
    date: "2026-07-05",
    amount: 1800,
    status: "Processing",
  },
  {
    id: "ORD-1003",
    customer: "Amit Roy",
    category: "Electronics",
    date: "2026-07-10",
    amount: 3200,
    status: "Pending",
  },
  {
    id: "ORD-1004",
    customer: "Sneha Paul",
    category: "Furniture",
    date: "2026-07-12",
    amount: 950,
    status: "Cancelled",
  },
  {
    id: "ORD-1005",
    customer: "Arjun Das",
    category: "Fashion",
    date: "2026-07-15",
    amount: 4500,
    status: "Completed",
  },
  {
    id: "ORD-1006",
    customer: "Riya Sen",
    category: "Furniture",
    date: "2026-07-18",
    amount: 5600,
    status: "Processing",
  },
  {
    id: "ORD-1007",
    customer: "Sourav Roy",
    category: "Electronics",
    date: "2026-07-20",
    amount: 2900,
    status: "Pending",
  },
  {
    id: "ORD-1008",
    customer: "Ananya Das",
    category: "Fashion",
    date: "2026-07-22",
    amount: 1200,
    status: "Completed",
  },
];

export const monthlyData = [
  { month: "Jan", revenue: 32000, sales: 120 },
  { month: "Feb", revenue: 42000, sales: 160 },
  { month: "Mar", revenue: 38000, sales: 145 },
  { month: "Apr", revenue: 55000, sales: 210 },
  { month: "May", revenue: 49000, sales: 190 },
  { month: "Jun", revenue: 68000, sales: 260 },
  { month: "Jul", revenue: 75000, sales: 285 },
];

export const pieData = [
  { name: "Completed", value: 540 },
  { name: "Processing", value: 180 },
  { name: "Pending", value: 90 },
  { name: "Cancelled", value: 46 },
];

export const statusColors = {
  Completed: "#16a34a",
  Processing: "#2563eb",
  Pending: "#f59e0b",
  Cancelled: "#ef4444",
};
