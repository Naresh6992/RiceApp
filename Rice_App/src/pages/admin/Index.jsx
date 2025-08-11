import React from "react";
import Sidebar from "../../components/admin/Sidebar";
import Header from "../../components/admin/Header";
// import ProductCard from '../../components/admin/products/ProductCard'
// import ProductList from '../../components/admin/products/ProductList'
import DashboardCharts from "../../components/admin/charts/DashboardCharts";
import DataTable from "../../components/admin/charts/DataTable";
const Index = () => {
  return (
    <div>
      <Header />
      <div className="conatainer-fluid">
        <div className="row">
          <div className="col-12 col-sm-12 col-md-2 col-lg-2">
            <Sidebar />
          </div>

          <div className="col-12 col-sm-12 col-md-10 col-lg-10">
            {/* <ProductList/> */}

            <DashboardCharts />
            <DataTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
