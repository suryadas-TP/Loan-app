import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function UploadDocuments() {
  const { applicantId } = useParams();
  const [file, setFile] = useState(null);
  const [docs, setDocs] = useState([]);
const navigate = useNavigate();
  const load = async () => {
    const r = await api.get(`/documents/applicant/${applicantId}`);
    setDocs(r.data);
  };

  const upload = async () => {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("applicantId", applicantId);

    await api.post("/documents/upload", fd);

    setFile(null);
    load();
     navigate("/confirm");
  };

  const remove = async (id) => {
    await api.delete(`/documents/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Upload Documents</h1>

      <div className="border p-4 mt-4 bg-gray-100">
        <input
          type="file"
          className="mb-3"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={upload}
          className="bg-blue-600 text-white px-4 py-2 mt-2"
        >
          Upload
        </button>
      </div>

      <h2 className="mt-6 mb-3 font-bold">Uploaded Files</h2>

      <ul className="space-y-2">
        {docs.map((d) => (
          <li
            key={d._id}
            className="flex justify-between border p-3 rounded"
          >
            {d.originalName}
            <button
              className="text-red-600"
              onClick={() => remove(d._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
