import { useState, useEffect } from "react";
import api from "../api";

export default function AdminPanel() {
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    api.get("/buses").then(res => setBuses(res.data));
  }, []);

  return (
    <div className="card">
      <h2>Admin Panel</h2>
      <h3>Buses</h3>
      {buses.map(bus => (
        <div key={bus.id} className="card">
          <p>{bus.busNumber} - Driver: {bus.driverName}</p>
        </div>
      ))}
    </div>
  );
}
