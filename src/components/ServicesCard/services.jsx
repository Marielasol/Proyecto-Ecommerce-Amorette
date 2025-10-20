import { Link } from "react-router-dom";
import { useCart } from "../../context/cartContext";


export  default function Services({ item }) {
  const { id, name, price, image } = item;
  const { addToCart } = useCart();
 
    return (
    <article className="card">
      <div className="image-container">
      <img src={image} alt={name} className="image" />
      <Link to={`/item/${id}`} className="btn-overlay">Ver detalle</Link>
      </div>
      <h3>{name}</h3>
      <p>${price}</p>
      <Link to={`/booking/${id}`} className="btn">Agendar servicio</Link>
    
    </article>
  );
}
