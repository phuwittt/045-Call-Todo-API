import Link from 'next/link';
import React from 'react';

interface ProductCardProps {
  product: {
    id: number;
    title: string;
    price: number;
    image: string;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    // กำหนด h-full เพื่อให้การ์ดทุกใบสูงเท่ากันในแถว
    <div className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-lg transition-shadow p-4 flex flex-col h-full">
      
      {/* 1. ส่วนรูปภาพ: คุมความสูงให้คงที่ และใช้ object-contain เพื่อไม่ให้รูปเบี้ยว */}
      <div className="h-48 w-full flex items-center justify-center bg-gray-50 rounded-md overflow-hidden mb-4">
        <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain p-2" />
      </div>

      {/* 2. ส่วนชื่อสินค้า: ใช้ line-clamp-2 เพื่อให้ชื่อยาวแค่ 2 บรรทัดพอดีกันทุกลูก */}
      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 flex-grow">
        {product.title}
      </h3>

      {/* 3. ส่วนราคา */}
      <div className="mb-4">
        <span className="text-lg font-bold text-blue-600">${product.price.toFixed(2)}</span>
      </div>

      {/* 4. ปุ่มกด: ดันไว้ล่างสุดเสมอ */}
      <Link 
        href={`/products/${product.id}`}
        className="w-full bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
      >
        View Detail
      </Link>
    </div>
  );
};

export default ProductCard;