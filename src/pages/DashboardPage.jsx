import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function DashboardPage() {
  const navigate = useNavigate();

  const today = new Date();
  const defaultStart = new Date(today.getFullYear(), today.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const defaultEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0)
    .toISOString()
    .split("T")[0];

  const [startDate, setStartDate] = useState(
    localStorage.getItem("startDate") || defaultStart
  );
  const [endDate, setEndDate] = useState(
    localStorage.getItem("endDate") || defaultEnd
  );

  const [prescriptions, setPrescriptions] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    localStorage.setItem("startDate", startDate);
    localStorage.setItem("endDate", endDate);
  }, [startDate, endDate]);

  const fetchPrescriptions = async (reset = false) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        startDate,
        endDate,
        limit: 5,
      });
      if (!reset && nextCursor) params.append("cursor", nextCursor);

      const res = await api.get(`/prescriptions?${params.toString()}`);

      const data = res.data.data || res.data;
      const cursor = res.data.nextCursor;

      setPrescriptions((prev) => (reset ? data : [...prev, ...data]));
      setNextCursor(cursor);
    } catch (err) {
      console.error(err);
      setError("Failed to load prescriptions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions(true);
  }, [startDate, endDate]);

  const handleFilter = (e) => {
    e.preventDefault();
    setNextCursor(null);
    fetchPrescriptions(true);
  };
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this prescription?"
    );
    if (!confirmed) return;

    try {
      await api.delete(`/prescriptions/${id}`);
      setPrescriptions((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete prescription. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-2xl font-semibold text-gray-700">
            Prescriptions
          </h1>
          <button
            onClick={() => navigate("/prescriptions/new")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + New Prescription
          </button>
          <button
            onClick={() => navigate("/reports")}
            className="bg-gray-100 text-white px-4 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            View Reports
          </button>
        </div>

        <form
          onSubmit={handleFilter}
          className="bg-white shadow rounded-2xl p-4 mb-6 flex flex-col md:flex-row gap-4 items-center"
        >
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </form>

        {loading ? (
          <div className="text-center py-6 text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center py-6 text-red-600">{error}</div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="min-w-full text-sm text-gray-700">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="py-3 px-4 text-left">Date</th>
                  <th className="py-3 px-4 text-left">Patient</th>
                  <th className="py-3 px-4 text-left">Age</th>
                  <th className="py-3 px-4 text-left">Gender</th>
                  <th className="py-3 px-4 text-left">Diagnosis</th>
                  <th className="py-3 px-4 text-left">Medicines</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {prescriptions.length > 0 ? (
                  prescriptions.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="py-2 px-4">{p.prescriptionDate}</td>
                      <td className="py-2 px-4">{p.patientName}</td>
                      <td className="py-2 px-4">{p.patientAge}</td>
                      <td className="py-2 px-4">{p.patientGender}</td>
                      <td className="py-2 px-4">{p.diagnosis}</td>
                      <td className="py-2 px-4">{p.medicines}</td>
                      <td className="py-2 px-4 text-center">
                        <button
                          onClick={() =>
                            navigate(`/prescriptions/${p.id}/edit`)
                          }
                          className="text-blue-600 hover:underline mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-4 text-gray-500 italic"
                    >
                      No prescriptions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {!loading && nextCursor && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => fetchPrescriptions(false)}
              className="bg-gray-200 text-white hover:bg-gray-300 px-5 py-2 rounded-lg transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
