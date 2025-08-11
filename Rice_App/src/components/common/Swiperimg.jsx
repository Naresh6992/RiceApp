// //

// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";

// const Swiperimg = () => {
//   return (
//     <div className="hero-swiper-container">
//       <Swiper
//         modules={[Autoplay, Pagination]}
//         autoplay={{ delay: 3000, disableOnInteraction: false }}
//         loop={true}
//         pagination={{ clickable: true }}
//         slidesPerView={1}
//         className="mySwiper"
//       >
//         {/* Slide 1: Main Hero */}
//         <SwiperSlide className="d-flex align-items-center justify-content-center hero-slide text-white">
//           <div className="container">
//             <div className="row align-items-center">
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 text-start">
//                 <h1 className="display-4 fw-bold text-dark ">
//                   {/* Premium Quality Rice <br /> Delivered to Your Doorstep */}
//                   Welcome to <span className="text-success">Rice</span>{" "}
//                   <span className="text-warning"> Mart</span>
//                 </h1>
//                 <p className="lead my-3 text-dark fw-bold fs-5">
//                   {/* 🎉 Upto <span className="fw-bold text-light fs-3">30% OFF</span> on First Order! */}
//                   "Your one-stop destination for premium rice varieties straight
//                   from the farm to your plate. From fragrant Basmati to
//                   nutritious Brown Rice"
//                 </p>
//                 <button className="btn btn-warning fw-bold px-4 py-2 shadow">
//                   Shop Now
//                 </button>
//               </div>
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 my-2">
//                 <img
//                   src="https://webstockreview.net/images/rice-clipart-rice-packet-9.png"
//                   alt="Hero"
//                   className="img-fluid "
//                 />
//               </div>
//             </div>
//           </div>
//         </SwiperSlide>

//         {/* Slide 2: Buy 1 Get 1 */}
//         <SwiperSlide className="d-flex align-items-center justify-content-center hero-slide text-white">
//           <div className="container">
//             <div className="row align-items-center">
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 my-5">
//                 <img
//                   src="/src/assets/buy1get1.png"
//                   alt="BOGO Rice"
//                   className="img-fluid"
//                 />
//               </div>
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 text-start">
//                 <h1 className="display-4 fw-bold text-success">
//                   <span className="text-warning"> Buy 1 Get 1 Free </span>{" "}
//                   <br /> On Select Varieties
//                 </h1>
//                 <p className="lead my-3 text-dark fs-5">
//                   🛒 Double the grains, double the joy. Limited stock!
//                 </p>
//                 <button className="btn btn-success fw-bold px-4 py-2 shadow">
//                   Claim Offer
//                 </button>
//               </div>
//             </div>
//           </div>
//         </SwiperSlide>

//         {/* Slide 3: Farmer Direct */}
//         <SwiperSlide className="d-flex align-items-center justify-content-center hero-slide text-white">
//           <div className="container">
//             <div className="row align-items-center">
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 text-start">
//                 <h1 className="display-4 fw-bold text-success ">
//                   Direct From Farmers <br />{" "}
//                   <span className="text-dark">Freshness Guaranteed</span>
//                 </h1>
//                 <p className="lead my-3 text-dark fs-5">
//                   Support local farmers and get the best farm-to-table rice.
//                 </p>
//                 <button className="btn btn-warning fw-bold px-4 py-2 shadow">
//                   Explore Now
//                 </button>
//               </div>
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6  my-5">
//                 <img
//                   src="https://sdmntpreastus.oaiusercontent.com/files/00000000-95ec-61f9-9a3a-f161e8886446/raw?se=2025-07-27T09%3A22%3A03Z&sp=r&sv=2024-08-04&sr=b&scid=c722fdf3-a372-5ac0-830f-48ae88686daf&skoid=b0fd38cc-3d33-418f-920e-4798de4acdd1&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-26T12%3A56%3A30Z&ske=2025-07-27T12%3A56%3A30Z&sks=b&skv=2024-08-04&sig=pgiPZZEClLyA1%2BefoNCjxI%2BGAombJ5W24BvnROAm%2Bgo%3D"
//                   alt="Farmer Rice"
//                   className="img-fluid mx-auto   "
//                 />
//               </div>
//             </div>
//           </div>
//         </SwiperSlide>

//         {/* Slide 4: Bulk Orders */}
//         <SwiperSlide className="d-flex align-items-center justify-content-center hero-slide text-white">
//           <div className="container">
//             <div className="row align-items-center">
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 text-start">
//                 <h1 className="display-4 fw-bold text-success">
//                   <span className="text-warning">Bulk Orders?</span> <br />{" "}
//                   We’ve Got You Covered
//                 </h1>
//                 <p className="lead my-3 text-dark  fs-5">
//                   Special pricing for restaurants, caterers, and retailers.
//                 </p>
//                 <button className="btn btn-outline-primary fw-bold px-4 py-2 shadow">
//                   Contact Us
//                 </button>
//               </div>
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 my-5">
//                 <img
//                   src="/src/assets/ricebg2.png"
//                   alt="Bulk Rice"
//                   className="img-fluid "
//                 />
//               </div>
//             </div>
//           </div>
//         </SwiperSlide>

//         {/* Slide 5: Organic Collection */}
//         <SwiperSlide className="d-flex align-items-center justify-content-center hero-slide text-white ">
//           <div className="container">
//             <div className="row align-items-center">
//               <div className="col-lg-6 text-start">
//                 <h1 className="display-4 fw-bold text-success">
//                   100% Organic Collection Taste the Purity
//                 </h1>
//                 <p className="lead my-3 text-dark fs-5">
//                   Chemical-free, delicious, and good for you.
//                 </p>
//                 <button className="btn btn-outline-success fw-bold px-4 py-2 shadow">
//                   Shop Organic
//                 </button>
//               </div>
//               <div className="col-lg-6 col-sm-12 col-12 col-md-6 ">
//                 <img
//                   src="https://tse4.mm.bing.net/th/id/OIP.65Q2y0lahpg1Y7hXcp2BUAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
//                   alt="Organic Rice"
//                   className="img-fluid shadow rounded"
//                 />
//               </div>
//             </div>
//           </div>
//         </SwiperSlide>
//       </Swiper>
//     </div>
//   );
// };

// export default Swiperimg;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
// import "../styles/Swiperimg.css"; // Optional: your custom styles

// Local image imports (replace with your actual paths)
// import buy1get1 from "../assets/buy1get1.png";
// import ricebg2 from "../assets/ricebg2.png";

const Swiperimg = () => {
  return (
    <div className="hero-swiper-container">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        slidesPerView={1}
        className="mySwiper"
      >
        {/* Slide 1: Welcome */}
        <SwiperSlide className="hero-slide">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 order-md-1 order-2 text-start">
                <h1 className="display-4 fw-bold text-dark">
                  Discover the <span className="text-success">Finest</span>{" "}
                  Grains
                </h1>
                <p className="lead text-muted">
                  Handpicked rice straight from organic farms. Taste purity in
                  every bite.
                </p>
                <button className="btn btn-success fw-bold px-4 py-2 shadow">
                  Shop Now
                </button>
              </div>
              <div className="col-md-6 order-md-2 order-1 text-center">
                <img
                  src="https://m.media-amazon.com/images/I/91L6D-aJemL._UF350,350_QL80_.jpg"
                  alt="Hero Rice"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2: Buy 1 Get 1 */}
        <SwiperSlide className="hero-slide">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 text-center">
                <img
                  src={
                    "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/app/images/products/sliding_image/373121a.jpg?ts=1691669708"
                  }
                  alt="BOGO Offer"
                  className="img-fluid"
                />
              </div>
              <div className="col-md-6 text-start">
                <h1 className="display-5 fw-bold text-warning">
                  Buy 1 Get 1 Free!
                </h1>
                <p className="lead text-muted">
                  On select Basmati and Sona Masoori packs. Hurry, limited
                  period offer.
                </p>
                <button className="btn btn-warning fw-bold px-4 py-2 shadow">
                  Claim Offer
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3: Farm Direct */}
        <SwiperSlide className="hero-slide">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 text-start">
                <h1 className="display-5 fw-bold text-success">
                  From Farm to Fork
                </h1>
                <p className="lead text-muted">
                  Get farm-fresh rice delivered directly to your doorstep. No
                  middlemen.
                </p>
                <button className="btn btn-outline-success fw-bold px-4 py-2 shadow">
                  Explore
                </button>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/765/765341.png"
                  alt="Farm Direct"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 4: Bulk Orders */}
        <SwiperSlide className="hero-slide">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 text-center">
                <img
                  src={
                    "https://5.imimg.com/data5/ANDROID/Default/2024/7/435967863/DP/IX/XH/108070763/product-jpeg.jpg"
                  }
                  alt="Bulk Orders"
                  className="img-fluid"
                />
              </div>
              <div className="col-md-6 text-start">
                <h1 className="display-5 fw-bold text-primary">
                  Need Bulk Supply?
                </h1>
                <p className="lead text-muted">
                  Special rates for hotels, caterers, and institutions. Reliable
                  & timely delivery.
                </p>
                <button className="btn btn-outline-primary fw-bold px-4 py-2 shadow">
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 5: Organic Collection */}
        <SwiperSlide className="hero-slide">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 text-start">
                <h1 className="display-5 fw-bold text-success">
                  100% Organic Rice
                </h1>
                <p className="lead text-muted">
                  Free from chemicals. Rich in taste. Good for you and your
                  family.
                </p>
                <button className="btn btn-success fw-bold px-4 py-2 shadow">
                  Shop Organic
                </button>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/992/992490.png"
                  alt="Organic Rice"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Swiperimg;
