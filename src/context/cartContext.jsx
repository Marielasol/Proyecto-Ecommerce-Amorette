import { createContext, useContext, useMemo, useState } from "react";


const CartContext = createContext();


export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Agregar producto o servicio al carrito
    const addToCart = (item) => {
        setCartItems((prevItems) => {
        const existing = prevItems.find((i) => i.id === item.id );
      // Si es servicio, no se acumula cantidad
      if (item.type === "service") {
        return [...prevItems, item];
      }

      // Si es producto, acumula cantidad
      if (existing) {
        return prevItems.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      } else {
        return [...prevItems, item];
      }
    });
  };

  // Sumar unidad (solo productos)
  const increaseQuantity = (itemId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.type === "product" && item.id === itemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Restar unidad (solo productos)
  const decreaseQuantity = (itemId) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.type === "product" && item.id === itemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0 || item.type === "service")
    );
  };

  const clearCart = () => setCartItems([]);

  // Eliminar ítem
  const removeFromCart = (itemId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== itemId)
    );
  };

  // Calcular totales
  const { totalItems, totalPrice } = useMemo(() => {
    const totalItems = cartItems.reduce((sum, item) => {
      return item.type === "product" ? sum + item.quantity : sum + 1;
    }, 0);

    const totalPrice = cartItems.reduce((sum, item) => {
      if (item.type === "product") {
        return sum + item.price * item.quantity;
      } else if (item.type === "service") {
        return sum + item.paidAmount;
      }
      return sum;
    }, 0);

    return { totalItems, totalPrice };
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}