import React from "react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import PrescriptionForm from "../components/PrescriptionForm";

export default function EditPrescriptionPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPrescription = async () => {
      try {
        const res = await api.get(`/prescriptions/${id}`);
        setInitialData(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load prescription");
      }
    };
    fetchPrescription();
  }, [id]);

  const handleSubmit = async (data) => {
    setLoading(true);
    setError("");
    try {
      await api.put(`/prescriptions/${id}`, data);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Failed to update prescription");
    } finally {
      setLoading(false);
    }
  };

  if (!initialData && !error)
    return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-center text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 flex justify-center">
      <div className="bg-white shadow rounded-2xl p-6 w-full max-w-2xl">
        <h1 className="text-xl font-semibold mb-4">Edit Prescription</h1>
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <PrescriptionForm
          initialData={initialData}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </div>
    </div>
  );
}
