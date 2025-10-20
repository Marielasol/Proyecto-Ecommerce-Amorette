import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getServicesById } from "../services/firebase/services";
import { useCart } from "../context/cartContext";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./ServicesCard/services.css"


export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");

  useEffect(() => {
    const fetchService = async () => {
      const data = await getServicesById(id);
      setItem(data);
      setLoading(false);
    };
    fetchService();
  }, [id]);

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return alert("Seleccioná fecha y hora");
    const bookingData = {
      ...item,
      type: "service",
      collection: "services",
      quantity: 1,
      bookedDate: selectedDate.toLocaleDateString(),
      bookedTime: selectedTime,
       paidAmount: item.price * 0.5,
    };
    addToCart(bookingData);
    navigate("/cart");
  };

  if (loading) return <p>Cargando servicio...</p>;
  if (!item) return <p>Servicio no encontrado.</p>;

  return (
    <section className="booking-card">
      <h2>Agendar servicio</h2>
      <img src={item.image} alt={item.name} className="image" />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p>Precio: ${item.price}</p>

      <div className="calendar-section">
        <label>Seleccioná fecha:</label>
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          dateFormat="dd/MM/yyyy"
          minDate={new Date()}
        />
      </div>

      <div className="time-section">
        <label>Seleccioná hora:</label>
        <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
          <option value="">-- Seleccionar --</option>
          <option value="10:00">10:00</option>
          <option value="12:00">12:00</option>
          <option value="14:00">14:00</option>
          <option value="16:00">16:00</option>
        </select>
      </div>

      <button className="btn" onClick={handleBooking}>Confirmar reserva</button>
    </section>
  );
}