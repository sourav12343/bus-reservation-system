import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function Booking() {
  const { tripId } = useParams();
  const [seats, setSeats] = useState(1);

  const handleBooking = async () => {
    try {
      const res = await api.post("/bookings", {
        seatsBooked: seats,
        trip: { id: tripId },
        user: { id: 2 } // replace with logged-in user id (decode JWT if needed)
      });
      alert("Booking successful!");
      window.location.href = `/ticket/${res.data.id}`;
    } catch {
      alert("Booking failed");
    }
  };

  return (
    <div className="card">
      <h2>Book Trip</h2>
      <input type="number" value={seats} onChange={(e) => setSeats(e.target.value)} />
      <button onClick={handleBooking}>Confirm Booking</button>
    </div>
  );
}
