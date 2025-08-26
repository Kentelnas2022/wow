"use client";
import { useState, useEffect } from "react";

export default function FeedbackTab() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("officialReports") || "[]");
    // only get resolved reports
    setReports(stored.filter((r) => r.status === "Resolved"));
  }, []);

  // Handle feedback submission
  const handleSubmitFeedback = (id, message) => {
    if (!message.trim()) return;

    const updated = reports.map((r) =>
      r.id === id
        ? {
            ...r,
            residentFeedback: [
              ...(r.residentFeedback || []),
              { text: message, date: new Date().toLocaleString() },
            ],
          }
        : r
    );

    setReports(updated);
    localStorage.setItem("officialReports", JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">💬 Feedback on Resolved Reports</h2>

      {reports.length === 0 ? (
        <p className="text-gray-500">No resolved reports yet.</p>
      ) : (
        reports.map((report) => (
          <div
            key={report.id}
            className="bg-white rounded-xl shadow-md p-6 border border-gray-200 space-y-3"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {report.title} – <span className="text-green-600">Resolved</span>
            </h3>
            <p className="text-sm text-gray-600">{report.description}</p>

            {/* Show existing feedback */}
            {report.residentFeedback?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-700">My Feedback:</h4>
                {report.residentFeedback.map((f, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-2"
                  >
                    <p className="text-gray-800 text-sm">{f.text}</p>
                    <span className="text-xs text-gray-500">{f.date}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Submit new feedback */}
            <FeedbackForm
              onSubmit={(msg) => handleSubmitFeedback(report.id, msg)}
            />
          </div>
        ))
      )}
    </div>
  );
}

// Simple feedback form for each report
function FeedbackForm({ onSubmit }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(message);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write your feedback..."
        className="w-full border border-gray-300 rounded-lg p-2 text-sm"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 text-sm"
      >
        Submit Feedback
      </button>
    </form>
  );
}
