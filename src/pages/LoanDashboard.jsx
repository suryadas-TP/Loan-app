import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function LoanDashboard() {
  const navigate = useNavigate();
  const [loans, setLoans] = useState([]);
  const [title, setTitle] = useState("");

  const load = async () => {
    const r = await api.get("/loans");
    setLoans(r.data);
  };

  const create = async () => {
    const r = await api.post("/loans", { title });
    navigate(`/applicants/${r.data._id}`);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Loans</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          placeholder="Loan name"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={create} className="bg-green-600 text-white px-4">
          Create
        </button>
      </div>

      <ul className="space-y-2">
        {loans.map((l) => (
          <li
            key={l._id}
            className="border p-3 rounded cursor-pointer"
            onClick={() => navigate(`/applicants/${l._id}`)}
          >
            {l.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
