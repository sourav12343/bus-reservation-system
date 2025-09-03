import { Link } from "react-router-dom";

export default function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="navbar">
      <h2>BTRS</h2>
      <div>
        <Link to="/dashboard" style={{ color: "white", marginRight: "15px" }}>Dashboard</Link>
        <Link to="/search" style={{ color: "white", marginRight: "15px" }}>Search Trips</Link>
        <Link to="/admin" style={{ color: "white", marginRight: "15px" }}>Admin</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
