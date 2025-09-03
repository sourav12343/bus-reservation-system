import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function SearchTrips() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    api.get("/trips").then(res => setTrips(res.data));
  }, []);

  return (
    <div className="card">
      <h2>Available Trips</h2>
      {trips.map(trip => (
        <div key={trip.id} className="card">
          <p>{trip.route.source} → {trip.route.destination}</p>
          <p>Bus: {trip.bus.busNumber}</p>
          <p>Date: {trip.date} | {trip.departureTime}</p>
          <Link to={`/booking/${trip.id}`}><button>Book</button></Link>
        </div>
      ))}
    </div>
  );
}
