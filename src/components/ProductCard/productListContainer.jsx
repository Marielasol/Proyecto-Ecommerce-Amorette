import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductList from "./productList";
import { getProducts, getProductsByCategory } from "../../services/firebase/products";
import "./product.css";

export default function ProductListContainer() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetcher = categoryId ? getProductsByCategory(categoryId) : getProducts();
    fetcher.then(setProducts).finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <p>Cargando productos...</p>;
  if (!products.length) return <p>No hay productos en esta categoría.</p>;

  

  return (
    <>
      <h1 className="greeting"> {categoryId ? ` · ${categoryId}` : ""}</h1>
      <ProductList products={products}/>
    </>
  );
}