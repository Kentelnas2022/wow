"use client";
import { useState } from "react";

export default function ViewStatus() {
  const [statusData] = useState([
    {
      brgy: "Purok 1",
      status: "Completed",
      time: "8:30 AM",
      route: {
        name: "Route A",
        type: "Residential",
        schedule: "Mon, Wed, Fri (06:00 - 10:00)",
        coverage: "Purok 1-3",
        collector: "Pedro Santos",
      },
    },
    {
      brgy: "Purok 2",
      status: "Pending",
      time: "Scheduled at 10:00 AM",
      route: {
        name: "Route A",
        type: "Residential",
        schedule: "Mon, Wed, Fri (06:00 - 10:00)",
        coverage: "Purok 1-3",
        collector: "Pedro Santos",
      },
    },
    {
      brgy: "Purok 3",
      status: "In Progress",
      time: "Started at 9:15 AM",
      route: {
        name: "Route A",
        type: "Residential",
        schedule: "Mon, Wed, Fri (06:00 - 10:00)",
        coverage: "Purok 1-3",
        collector: "Pedro Santos",
      },
    },
    {
      brgy: "Purok 4",
      status: "Not Collected",
      time: "Awaiting schedule",
      route: {
        name: "Route B",
        type: "Commercial",
        schedule: "Tue, Thu, Sat (05:00 - 09:00)",
        coverage: "Main Street, Market Area",
        collector: "Jose Garcia",
      },
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "text-green-600";
      case "Pending":
        return "text-yellow-600";
      case "In Progress":
        return "text-blue-600";
      default:
        return "text-red-600";
    }
  };

  return (
    <div className="bg-white text-gray-800 rounded-2xl shadow-lg overflow-hidden">
      <h2 className="text-xl font-semibold px-6 py-4 border-b border-gray-200">
        Waste Collection Status
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-6 py-3 text-left">Barangay</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Time</th>
              <th className="px-6 py-3 text-left">Route</th>
              <th className="px-6 py-3 text-left">Schedule</th>
              <th className="px-6 py-3 text-left">Coverage</th>
              <th className="px-6 py-3 text-left">Collector</th>
            </tr>
          </thead>
          <tbody>
            {statusData.map((item, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{item.brgy}</td>
                <td
                  className={`px-6 py-4 font-semibold ${getStatusColor(
                    item.status
                  )}`}
                >
                  {item.status}
                </td>
                <td className="px-6 py-4">{item.time}</td>
                <td className="px-6 py-4">
                  {item.route.name} ({item.route.type})
                </td>
                <td className="px-6 py-4">{item.route.schedule}</td>
                <td className="px-6 py-4">{item.route.coverage}</td>
                <td className="px-6 py-4">{item.route.collector}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
