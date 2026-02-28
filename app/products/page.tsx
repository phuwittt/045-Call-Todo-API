"use client"
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}
const ProductPage = () => {
  const [products, setProducts] = useState([]);
  //call api

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products?limit=10");
        const data = await res.json();
        setProducts(data); // เอาข้อมูลที่ได้มาเก็บใน State เพื่อให้หน้าจอวาดใหม่
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {products.map((product:ProductItem ) => (
        <ProductCard key={product.id} product={product}></ProductCard>
      ))}
    </div>
  );
};
export default ProductPage;