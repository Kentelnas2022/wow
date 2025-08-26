"use client";
import { useState } from "react";

export default function ReportsTab({ reports, setReports }) {
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("Garbage Overflow");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newReport = {
      id: Date.now(), // unique id
      title: `${category} - ${new Date().toLocaleDateString()}`,
      location: "Resident Submitted",
      reporter: "Resident User",
      contact: "N/A",
      description: message,
      photos: [],
      time: "Just now",
      category: category.toLowerCase(),
      status: "Pending",
      priority: "Medium Priority",
      feedback: null,
      rating: null,
      showResponseBox: false,
      isCalling: false,
    };

    // update local state
    setReports([...reports, newReport]);

    // save into localStorage for official Reports
    const stored = JSON.parse(localStorage.getItem("officialReports") || "[]");
    localStorage.setItem("officialReports", JSON.stringify([...stored, newReport]));

    setMessage("");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">📢 Report an Issue</h2>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-md space-y-3">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            <option>Garbage Overflow</option>
            <option>Missed Collection</option>
            <option>Illegal Dumping</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Details</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe the issue..."
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <button
          type="submit"
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Submit Report
        </button>
      </form>
    </div>
  );
}
