import React from "react";
import { Table, Progress, Typography } from "antd";
import "antd/dist/reset.css";

const { Title } = Typography;

const userData = [
  {
    key: "1",
    name: "Elisee Tamalakian",
    email: "eliseet@ricewala.gov",
    region: "Asia",
    country: "Canada",
    volume: "154047.25",
    amount: "$892,126.75",
    satisfaction: 90,
  },
  {
    key: "2",
    name: "Jena Richardson",
    email: "jena@wholesales.io",
    region: "Europe",
    country: "China",
    volume: "91291.43",
    amount: "$487,504.27",
    satisfaction: 78,
  },
  {
    key: "3",
    name: "Delphine Mort",
    email: "delphine@domain.com",
    region: "Europe",
    country: "China",
    volume: "99325.11",
    amount: "$223,114.07",
    satisfaction: 45,
  },
  {
    key: "4",
    name: "Neel Gannieff",
    email: "neel@ricewala.edu",
    region: "Asia",
    country: "Russia",
    volume: "907.84",
    amount: "$124,880.11",
    satisfaction: 20,
  },
  {
    key: "5",
    name: "Lena Corsbee",
    email: "lena@corsbee.com",
    region: "North America",
    country: "USA",
    volume: "87210.11",
    amount: "$312,456.89",
    satisfaction: 67,
  },
];

const columns = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Region",
    dataIndex: "region",
    key: "region",
    filters: [
      { text: "Asia", value: "Asia" },
      { text: "Europe", value: "Europe" },
      { text: "North America", value: "North America" },
    ],
    onFilter: (value, record) => record.region === value,
  },
  {
    title: "Country",
    dataIndex: "country",
    key: "country",
  },
  {
    title: "Volume",
    dataIndex: "volume",
    key: "volume",
    sorter: (a, b) => parseFloat(a.volume) - parseFloat(b.volume),
  },
  {
    title: "Amount",
    dataIndex: "amount",
    key: "amount",
  },
  {
    title: "Satisfaction",
    dataIndex: "satisfaction",
    key: "satisfaction",
    render: (value) => (
      <Progress
        percent={value}
        size="small"
        strokeColor={
          value > 75 ? "#52c41a" : value > 40 ? "#faad14" : "#ff4d4f"
        }
      />
    ),
  },
];

const DataTable = () => {
  return (
    <div style={{ padding: "40px" }}>
      {/* <Title level={2} style={{ textAlign: "center", color: "#52c41a" }}>
        Top Sellers
      </Title> */}
      <h1 className="text-success text-center mb-5">Top Sellers</h1>
      <Table
        columns={columns}
        dataSource={userData}
        pagination={{ pageSize: 3 }}
        bordered
      />
    </div>
  );
};

export default DataTable;
