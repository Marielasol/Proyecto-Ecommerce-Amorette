import { useCart } from "../../context/cartContext";
import "./cart.css";


export default function CartItem({ product }) {
  const { removeFromCart } = useCart();
  return (
    <li className="cart-item">
      <img src={product.image} alt={product.name} />
      <div className="cart-details">
        <h4>{product.name}</h4>
        <p>Cantidad: {product.quantity}</p>
        <p>Precio: ${product.price} · Subtotal: ${product.price * product.quantity}</p>
      </div>
      <button onClick={() => removeFromCart(product.id)} className="btn">Eliminar</button>
    </li>
  );
}