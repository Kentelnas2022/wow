"use client";

export default function ScheduleTab({ currentUser, schedulesByPurok }) {
  if (!currentUser) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-md text-center text-gray-600">
        No user data found.
      </div>
    );
  }

  const userSchedule = schedulesByPurok[currentUser.purok] || [];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">
        📅 {currentUser.purok} Collection Schedule
      </h2>

      {userSchedule.length === 0 ? (
        <p className="text-gray-500">No schedule available.</p>
      ) : (
        <ul className="space-y-3">
          {userSchedule.map((s, idx) => (
            <li
              key={idx}
              className={`p-4 rounded-lg shadow-md border-l-4 ${
                s.color === "green"
                  ? "border-green-500 bg-green-50"
                  : s.color === "blue"
                  ? "border-blue-500 bg-blue-50"
                  : s.color === "gray"
                  ? "border-gray-500 bg-gray-50"
                  : s.color === "yellow"
                  ? "border-yellow-500 bg-yellow-50"
                  : "border-indigo-500 bg-indigo-50"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold">{s.day}</span>
                <span className="text-sm text-gray-600">{s.time}</span>
              </div>
              <p className="text-gray-700">{s.type}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
