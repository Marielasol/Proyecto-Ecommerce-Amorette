import ProductCard from "./productCard";
import { useCart } from "../../context/cartContext";

export default function ProductList({ products }) {
    const { addToCart } = useCart();
  return (
    <section className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={(qty)=>
          addToCart({ ...product, quantity: qty, type: "product", collections: "products" })
          }
        />
      ))}
    </section>
  );
}