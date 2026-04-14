import { useState } from "react";
import api from "../api/axios";

export default function Upload() {
  const [file, setFile] = useState(null);

  const upload = async () => {
    if (!file) return alert("Please select a file");

    const form = new FormData();
    form.append("file", file);
    form.append("shop_id", 1);

    await api.post("/orders", form);
    alert("Order created!");
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-md rounded-xl p-8 max-w-lg w-full">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">Upload Your Document</h1>

        <input
          type="file"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={upload}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
        >
          Upload File
        </button>
      </div>
    </div>
  );
}
