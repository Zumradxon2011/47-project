import { createContext, useState } from "react";

export const BasketContext = createContext();

export const BasketProvider = ({ children }) => {

  const [basketItems, setBasketItems] = useState([]);


  const addToBasket = (product) => {
    setBasketItems((prevItems) => {

      const exist = prevItems.find((item) => item.id === product.id);
      if (exist) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
  
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromBasket = (id) => {
    setBasketItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <BasketContext.Provider value={{ basketItems, addToBasket, removeFromBasket }}>
      {children}
    </BasketContext.Provider>
  );
};