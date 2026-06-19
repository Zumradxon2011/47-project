import React, { useContext, useState } from "react";
import { BasketContext } from "../context/BasketContext";

const Navbar = () => {
  const { basketItems, removeFromBasket } = useContext(BasketContext);
  const [isOpen, setIsOpen] = useState(false); 


  const totalCount = basketItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative z-50">

      <nav className="flex justify-between items-center p-5 bg-white border-b border-gray-100 px-6 md:px-12 shadow-sm">
        <h2 className="text-2xl font-black tracking-wider text-black">LOGO</h2>
        
        <ul className="hidden md:flex space-x-8 font-medium text-gray-600">
          <li className="hover:text-black cursor-pointer transition-colors">Bosh sahifa</li>
          <li className="hover:text-black cursor-pointer transition-colors">Biz haqimizda</li>
          <li className="hover:text-black cursor-pointer transition-colors">Aloqa</li>
        </ul>
        

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 py-2 px-4 rounded-xl transition-all"
        >
          <span className="text-xl">🛒</span>
          <span className="font-semibold text-gray-800">Savat</span>
          {totalCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
              {totalCount}
            </span>
          )}
        </button>
      </nav>

      {isOpen && (
        <div className="absolute right-4 md:right-12 mt-2 w-80 sm:w-96 bg-white border border-gray-100 rounded-2xl shadow-xl p-4 max-h-[450px] overflow-y-auto">
          <div className="flex justify-between items-center border-b pb-3 mb-3">
            <h3 className="font-bold text-lg text-gray-800">Savatdagi mahsulotlar</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black text-sm">Yopish</button>
          </div>

          {basketItems.length === 0 ? (
            <p className="text-gray-500 text-center py-6">Savatingiz hozircha bo'sh</p>
          ) : (
            <div className="space-y-4">
              {basketItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b border-gray-50 pb-3">
                  <div className="flex items-center space-x-3">
                    <img src={item.thumbnail} alt={item.title} className="w-12 h-12 object-cover rounded-lg bg-gray-50" />
                    <div>
                      <h4 className="font-semibold text-sm text-gray-800 line-clamp-1">{item.title}</h4>
                      <p className="text-xs text-gray-500">${item.price} x {item.quantity}</p>
                    </div>
                  </div>
                  

                  <button 
                    onClick={() => removeFromBasket(item.id)}
                    className="text-xs text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors font-medium"
                  >
                    O'chirish
                  </button>
                </div>
              ))}
              
              <div className="pt-2 flex justify-between items-center font-bold text-gray-900">
                <span>Umumiy:</span>
                <span>
                  ${basketItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;