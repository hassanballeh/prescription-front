import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import PrescriptionForm from "../components/PrescriptionForm";

export default function CreatePrescriptionPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data) => {
    setLoading(true);
    setError("");
    try {
      await api.post("/prescriptions", data);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Failed to save prescription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 flex justify-center">
      <div className="bg-white shadow rounded-2xl p-6 w-full max-w-2xl">
        <h1 className="text-xl font-semibold mb-4">New Prescription</h1>
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <PrescriptionForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
