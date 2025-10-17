import { Link } from "react-router-dom";
import {imagenes} from '../../assets/images/imagenes';
import { useCart } from "../../context/cartContext";

export default function CartWidget() {
const { totalItems}  = useCart();
  return (
    
      <Link to="/cart" className="cart-widget" aria-label="Carrito">
      <img src={imagenes.imgCarrito} alt="Carrito de compras" width="50" />
      {totalItems > 0 && <span className="badge">{totalItems}</span>}
      </Link>
    
  );
};

