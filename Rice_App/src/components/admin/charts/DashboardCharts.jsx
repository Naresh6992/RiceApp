import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Sample data
const chartData = [
  { day: "Tue", revenue: 300, orders: 40, customers: 25 },
  { day: "Wed", revenue: 400, orders: 38, customers: 28 },
  { day: "Thu", revenue: 350, orders: 35, customers: 22 },
  { day: "Fri", revenue: 500, orders: 42, customers: 26 },
  { day: "Sat", revenue: 700, orders: 46, customers: 24 },
  { day: "Sun", revenue: 600, orders: 44, customers: 23 },
  { day: "Mon", revenue: 800, orders: 50, customers: 30 },
];

const userData = [
  {
    name: "Elisee Tamalakian",
    email: "etamalakian@ricewala.gov",
    region: "Asia",
    country: "Canada",
    volume: "154047.25",
    amount: "$892,126.75",
    satisfaction: 90,
  },
  {
    name: "Jena Richardson",
    email: "jrichardson@wholessalesinv.io",
    region: "Europe",
    country: "China",
    volume: "91291.43",
    amount: "$487,504.27",
    satisfaction: 78,
  },
  {
    name: "Delphine Mort",
    email: "dmort@8151.com",
    region: "Europe",
    country: "China",
    volume: "99325.11",
    amount: "$223,114.07",
    satisfaction: 45,
  },
  {
    name: "Neel Gannieff",
    email: "ngannieff@ricewala.edu",
    region: "Asia",
    country: "Russia",
    volume: "907.84",
    amount: "$124,880.11",
    satisfaction: 20,
  },
];

const DashboardCharts = () => {
  return (
    <>
      <h1 className="text-success text-center mt-2">Besiness Over View</h1>
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        {/* Top Summary Cards */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          {[
            { title: "Today's Sales", value: "$53,000", change: "+30%" },
            { title: "Today's Users", value: "3,200", change: "+20%" },
            { title: "New Clients", value: "1,200", change: "-20%" },
            { title: "New Orders", value: "$13,200", change: "+10%" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                padding: "20px",
                // background: "#fff",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <h4>{item.title}</h4>
              <h2>{item.value}</h2>
              <span
                style={{ color: item.change.startsWith("-") ? "red" : "green" }}
              >
                {item.change}
              </span>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
          {/* Line Chart - Daily Revenue */}
          <div
            style={{
              flex: 1,
              // background: "#fff",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <h4>Daily Revenue</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8884d8"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Daily Orders */}
          <div
            style={{
              flex: 1,
              // background: "#fff",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <h4>Daily Orders</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - New Customers */}
          <div
            style={{
              flex: 1,
              // background: "#fff",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <h4>New Customers</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="customers" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardCharts;
