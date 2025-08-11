import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Percent } from "antd/es/progress/style";

const ProductCard = ({ image, title, price,Percent, description }) => {
    console.log(image,price,title)
  return (
    <>
    <div className="row">
<div className="">
     <div className="card shadow-sm" >
      <div className="card-body">
        <h5 className="card-title fw-bold">{title}</h5>
        {/* <p className="card-text text-muted">{description}</p> */}
        <p className="text-success fw-bold fs-4">{price} <span className="fs-5">{Percent}</span> </p> 
       
      </div>
    </div>
</div>

</div>
</>
  );
};

export default ProductCard;

