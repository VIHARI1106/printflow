import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <Link to="/" className="text-xl font-semibold text-blue-600">
        Print Portal
      </Link>

      <div className="flex space-x-6 text-gray-700">
        <Link className="hover:text-blue-600" to="/">Upload</Link>
        <Link className="hover:text-blue-600" to="/orders">My Orders</Link>
        <Link className="hover:text-blue-600" to="/login">Login</Link>
        <Link className="hover:text-blue-600" to="/register">Register</Link>
      </div>
    </nav>
  );
}
