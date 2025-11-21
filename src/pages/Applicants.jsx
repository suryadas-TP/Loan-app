import { useState, useEffect } from "react";
import api from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

export default function Applicants() {
  const { loanId } = useParams();
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); 
  const [phone, setPhone] = useState(""); 
  const [active, setActive] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    const r = await api.get(`/applicants/by-loan/${loanId}`);
    setList(r.data);
    if (r.data.length > 0) setActive(r.data[0]._id);
  };

  const add = async () => {
    if (!name || !email || !phone) {
      alert("Name, email, and phone are required");
      return;
    }

    await api.post("/applicants", { name, email, phone, loanId });
    setName("");
    setEmail("");
    setPhone("");
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Applicants</h1>

      <div className="flex gap-2 my-4">
        <input
          className="border p-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button onClick={add} className="bg-blue-600 text-white px-4">
          Add
        </button>
      </div>

      <div className="flex gap-3 border-b pb-3 mb-4">
        {list.map((a) => (
          <button
            key={a._id}
            className={`px-4 py-1 rounded ${
              active === a._id ? "bg-blue-600 text-white" : "bg-gray-300"
            }`}
            onClick={() => setActive(a._id)}
          >
            {a.name}
          </button>
        ))}
      </div>

      {active && (
        <button
          className="bg-green-600 text-white px-4 py-2"
          onClick={() => navigate(`/upload/${active}`)}
        >
          Upload Documents
        </button>
      )}

      <button
        className="bg-gray-700 text-white px-4 py-2 ml-4"
        onClick={() => navigate("/confirm")}
      >
        Next →
      </button>
    </div>
  );
}
