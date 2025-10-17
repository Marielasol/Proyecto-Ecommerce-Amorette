import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ServicesList from "./servicesList";
import { getServices, getServicesByCategory } from "../../services/firebase/services";

export default function ServicesListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetcher = categoryId ? getServicesByCategory(categoryId) : getServices();
    fetcher.then(setItems).finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <p>Cargando productos...</p>;
  if (!items.length) return <p>No hay productos en esta categoría.</p>;

  return (
    <>
      <h1 className="greeting">{categoryId ? ` · ${categoryId}` : ""}</h1>
      <ServicesList items={items} />
    </>
  );
}