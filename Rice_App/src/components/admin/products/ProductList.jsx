import React from 'react'
import ProductCard from './ProductCard';
const ProductList = () => {
   const products = [
    {
      id: 1,

      title: "Todays Sales",
      
     userscount: `$1200`,
     percent : "10%"
    },
    {
      id: 2,
      title: "Todays Users",
     userscount: 950,
     percent : "25%"
    },
    {
      id: 3,
      title: "New Vendors",
      userscount: 700,
      percent : "12%"
    },
       {
      id: 4,
      title: "New Orders",
      userscount: 700,
      percent : "17%"
    }
  ];

  return (
    <div className="container py-4">
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-md-3" key={product.id}>
            <ProductCard
            
              title={product.title}
              description={product.description}
              price={product.userscount}
              percent={product.percent}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList
