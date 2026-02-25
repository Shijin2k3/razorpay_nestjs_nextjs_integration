import React from "react";
import products from "../apis/product.json";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  return (
    <div className="bg-white p-10">
      <div className="flex flex-wrap gap-8 justify-center">
        {products.map((product, i) => (
          <ProductCard key={i} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
