"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle2, FileCheck, MessageSquare } from "lucide-react";

export default function Archive() {
  const [selectedItem, setSelectedItem] = useState(null);

  const archives = {
    "Completed Collections": [
      { id: 3, title: "Brgy. 3 - Plastics", date: "2025-08-19", details: "Collection completed successfully at 4:00 PM." },
      { id: 4, title: "Brgy. 7 - Biodegradables", date: "2025-08-17", details: "Truck No. 12 completed the task." },
    ],
    "Resolved Reports": [
      { id: 5, title: "Illegal Dumping - Brgy. 2", date: "2025-08-15", details: "Report marked resolved. Area cleared." },
      { id: 6, title: "Missed Collection - Brgy. 4", date: "2025-08-14", details: "Recollection scheduled and completed." },
    ],
    "Sent SMS Alerts": [
      { id: 7, title: "Collection Reminder", date: "2025-08-21", details: "Sent to All Residents: 'Reminder: Waste collection will happen today...'" },
      { id: 8, title: "Emergency Alert", date: "2025-08-19", details: "⚠️ Sent to All Residents: 'Emergency: Please be advised of an urgent waste-related announcement...'" },
      { id: 9, title: "Educational Tip", date: "2025-08-18", details: "Sent to Purok 1: 'Eco Tip: Segregate biodegradable and non-biodegradable waste...'" },
    ],
  };

  // Category styles (modern + distinct)
  const categoryStyles = {
    "Completed Collections": {
      icon: <CheckCircle2 className="w-6 h-6 text-green-500" />,
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
    },
    "Resolved Reports": {
      icon: <FileCheck className="w-6 h-6 text-blue-500" />,
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
    },
    "Sent SMS Alerts": {
      icon: <MessageSquare className="w-6 h-6 text-purple-500" />,
      bg: "bg-purple-50",
      border: "border-purple-200",
      text: "text-purple-700",
    },
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Archive</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.keys(archives).map((category) => (
          <div
            key={category}
            className={`rounded-xl shadow-md border p-5 ${categoryStyles[category].bg} ${categoryStyles[category].border}`}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4">
              {categoryStyles[category].icon}
              <h2 className={`text-xl font-semibold ${categoryStyles[category].text}`}>
                {category}
              </h2>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {archives[category].map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-800">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                    <button
                      onClick={() =>
                        setSelectedItem(selectedItem === item.id ? null : item.id)
                      }
                      className="text-gray-600 hover:text-gray-900 transition"
                    >
                      {selectedItem === item.id ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Expanded details */}
                  {selectedItem === item.id && (
                    <div className="mt-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100 animate-fadeIn">
                      {item.details}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
