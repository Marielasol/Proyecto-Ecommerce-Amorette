import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getServicesById } from "../../services/firebase/services";
import { Link } from "react-router-dom";
import "./services.css"

export default function ServiceDetail() {

  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    if (!id) return;

    const fetchService = async () => {
      const data = await getServicesById(id);
      setItem(data);
      setLoading(false);
    };

    fetchService();
  }, [id]);

  if (loading) return <p>Cargando servicio...</p>;
  if (!item) return <p>Servicio no encontrado.</p>;

  return (
    <section className="service-card">
      <div className="service-image">
        <img src={item.image} alt={item.name} className="image" /></div>
      <div className="service-info">
        <h3>{item.name}</h3>
          <p className="description">{item.description}</p>
          <div className="price-button">
          <p className="price">${item.price}</p>
          <Link to={`/booking/${id}`} className="btn">Agendar servicio</Link>
        </div>
      </div>

    </section>
  );
}