
import ProductCount from "./productCount";
import { useCart } from "../context/CartContext";

const ProductDetail = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (quantity) => {
    addToCart({ ...product, quantity, type: "product", collection: "products" });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <img src={product.image} alt={product.name} width="300" />
      <h2>{product.name}</h2>
      <p>Descripción: {product.description}</p>
      <p>Precio: ${product.price}</p>
      <ProductCount stock={product.stock} onAdd={handleAddToCart} />
    </div>
  );
};

export default ProductDetail;