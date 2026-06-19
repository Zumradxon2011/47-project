import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { BasketContext } from "../context/BasketContext";

const Cards = () => {
  const { addToBasket } = useContext(BasketContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProducts(res.data.products));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Mahsulotlar</h1>
      

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((pr) => (
          <div 
            key={pr.id} 
            className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-full h-48 bg-gray-50 rounded-xl overflow-hidden mb-4 flex items-center justify-center">
                <img 
                  src={pr.thumbnail} 
                  alt={pr.title} 
                  className="object-contain h-full w-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h2 className="text-lg font-semibold text-gray-800 line-clamp-1 mb-1">{pr.title}</h2>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">{pr.description}</p>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-2">
              <span className="text-xl font-bold text-gray-900">${pr.price}</span>
              <button 
                onClick={() => addToBasket(pr)}
                className="bg-black hover:bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded-xl transition-colors duration-200"
              >
                Savatga qo'shish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;