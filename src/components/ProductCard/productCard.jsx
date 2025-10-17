
import ProductCount from "./productCount";
import "./product.css";

const ProductCard = ({ product, onAdd })=> {
  return (
    <div className="grid">
      <img src={product.image} alt={product.name} width="150" />
      <h3>{product.name}</h3>
      <p>Precio: ${product.price}</p>
      <ProductCount stock={product.stock} onAdd={(qty) => onAdd(product, qty)} />
    </div>
  );
};


export default ProductCard;