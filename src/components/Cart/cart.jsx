import CartItem from "./cartItem";
import { Link } from "react-router-dom";

import { useCart } from "../../context/cartContext";

const Cart = () =>{
  const {
    cartItems,
    clearCart,
    totalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
    <div className="empty-cart"><p> El carrito está vacío.</p>
    <Link to="/" className="btn2">Agregar productos</Link>
    </div>
    )
  }
   
  

  return (
    <section className="cart-card">
      <h2>Carrito</h2>
      <ul className="cart-list">
        {cartItems.map(item => <CartItem key={item.id} product={item} />)}
      </ul>
      <div className="cart-btn">
        <p>Total: ${totalPrice}</p>
        <button className="btn" onClick={clearCart}>Vaciar</button>
        <Link to="/" className="btn2">Agregar mas productos</Link>
        <Link to="/checkout" className="btn1">Finalizar compra</Link>
      </div>
    </section>
  );
}

export default Cart;