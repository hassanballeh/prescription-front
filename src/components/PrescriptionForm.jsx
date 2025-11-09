import { useState } from "react";
import React from "react";
export default function PrescriptionForm({
  initialData = {},
  onSubmit,
  loading,
}) {
  const [form, setForm] = useState({
    prescriptionDate: initialData.prescriptionDate || "",
    patientName: initialData.patientName || "",
    patientAge: initialData.patientAge || "",
    patientGender: initialData.patientGender || "Male",
    diagnosis: initialData.diagnosis || "",
    medicines: initialData.medicines || "",
    nextVisitDate: initialData.nextVisitDate || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.prescriptionDate) newErrors.prescriptionDate = "Date is required";
    if (!form.patientName.trim())
      newErrors.patientName = "Patient name is required";
    if (!form.patientAge || isNaN(form.patientAge))
      newErrors.patientAge = "Valid age required";
    if (form.patientAge < 0 || form.patientAge > 120)
      newErrors.patientAge = "Age must be between 0 and 120";
    if (!form.patientGender) newErrors.patientGender = "Gender required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 mb-1">
          Prescription Date
        </label>
        <input
          type="date"
          name="prescriptionDate"
          value={form.prescriptionDate}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
        {errors.prescriptionDate && (
          <p className="text-red-500 text-sm">{errors.prescriptionDate}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-700 mb-1">Patient Name</label>
        <input
          type="text"
          name="patientName"
          value={form.patientName}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
        {errors.patientName && (
          <p className="text-red-500 text-sm">{errors.patientName}</p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">
            Patient Age
          </label>
          <input
            type="number"
            name="patientAge"
            value={form.patientAge}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />
          {errors.patientAge && (
            <p className="text-red-500 text-sm">{errors.patientAge}</p>
          )}
        </div>

        <div className="flex-1">
          <label className="block text-sm text-gray-700 mb-1">Gender</label>
          <select
            name="patientGender"
            value={form.patientGender}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          {errors.patientGender && (
            <p className="text-red-500 text-sm">{errors.patientGender}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm text-gray-700 mb-1">Diagnosis</label>
        <textarea
          name="diagnosis"
          value={form.diagnosis}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          rows="3"
        />
      </div>
      <div>
        <label className="block text-sm text-gray-700 mb-1">Medicines</label>
        <textarea
          name="medicines"
          value={form.medicines}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          rows="3"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-700 mb-1">
          Next Visit Date (optional)
        </label>
        <input
          type="date"
          name="nextVisitDate"
          value={form.nextVisitDate}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        {loading ? "Saving..." : "Save Prescription"}
      </button>
    </form>
  );
}
