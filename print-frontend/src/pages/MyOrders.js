import { useEffect, useState } from "react";
import api from "../api/axios";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/my-orders").then(res => {
      setOrders(res.data.orders);
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-blue-700 mb-6">My Orders</h1>

      <table className="w-full border rounded-lg overflow-hidden">
        <thead className="bg-blue-100 text-blue-800">
          <tr>
            <th className="p-3 text-left">Order ID</th>
            <th className="p-3 text-left">Shop</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b hover:bg-gray-100">
              <td className="p-3">{o.id}</td>
              <td className="p-3">{o.shop_id}</td>
              <td className="p-3 capitalize">{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
