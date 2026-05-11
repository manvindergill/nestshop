import { createContext, useState } from "react";

const StoreContext = createContext();

function Context({ children }) {
  const [cart, setCart] = useState([]);

  function addtocart(payload) {
    const isProductExist = cart.find((item) => item.id === payload.id);

    // IF PRODUCT EXISTS
    if (isProductExist) {
      const updatedCart = cart.map((item) => {
        return item.id === payload.id ? { ...item, qty: item.qty + 1 } : item;
      });

      setCart(updatedCart);
    }

    // IF PRODUCT DOES NOT EXIST
    else {
      setCart([
        ...cart,
        {
          ...payload,
          qty: 1,
        },
      ]);
    }
  }

  // remove item

  function removeItem(id) {
    const items = cart.filter((item) => item.id !== id);
    setCart(items);
  }

  // change quantity
  function changeQty(flag, id) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        // INCREASE
        if (flag === "inc") {
          return {
            ...item,
            qty: item.qty + 1,
          };
        }

        // DECREASE
        if (flag === "dec") {
          // STOP AT 1
          if (item.qty <= 1) {
            return item;
          }

          return {
            ...item,
            qty: item.qty - 1,
          };
        }
      }

      return item;
    });

    setCart(updatedCart);
  }

  const total = cart.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);

  return (
    <StoreContext.Provider
      value={{
        addtocart,
        cart,
        removeItem,
        changeQty,
        total
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export { StoreContext };

export default Context;
