import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ReportPage() {
  const navigate = useNavigate();

  const today = new Date();
  const defaultStart = new Date(today.getFullYear(), today.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const defaultEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0)
    .toISOString()
    .split("T")[0];

  const [startDate, setStartDate] = useState(
    localStorage.getItem("reportStartDate") || defaultStart
  );
  const [endDate, setEndDate] = useState(
    localStorage.getItem("reportEndDate") || defaultEnd
  );

  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    localStorage.setItem("reportStartDate", startDate);
    localStorage.setItem("reportEndDate", endDate);
  }, [startDate, endDate]);

  const fetchReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(
        `/prescriptions/reports/daywise?start=${startDate}&end=${endDate}`
      );
      setReportData(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load report data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [startDate, endDate]);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchReport();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-2xl font-semibold text-gray-700">
            Day-wise Report
          </h1>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            ← Back to Dashboard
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
        ) : reportData.length === 0 ? (
          <div className="text-center py-6 text-gray-500 italic">
            No data for the selected range.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto bg-white rounded-2xl shadow mb-8">
              <table className="min-w-full text-sm text-gray-700">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="py-3 px-4 text-left">Date</th>
                    <th className="py-3 px-4 text-left">Prescription Count</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((r, i) => (
                    <tr
                      key={i}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="py-2 px-4">{r.day || r.date}</td>
                      <td className="py-2 px-4">
                        {r.count || r.prescriptionCount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white shadow rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4 text-gray-700">
                Prescriptions Per Day
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={reportData}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
