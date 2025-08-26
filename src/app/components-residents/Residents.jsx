"use client";

import { useState, useEffect } from "react";
import HomeTab from "./HomeTab";
import ScheduleTab from "./ScheduleTab";
import ReportsTab from "./ReportsTab";
import FeedbackTab from "./FeedbackTab";
import EducationTab from "./EducationTab"; // ✅ keep only once
import ProfileModal from "./ProfileModal";
import EmergencyModal from "./EmergencyModal";

// 🔹 Mock demo users
const demoUsers = [
  { mobile: "09123456789", password: "resident123", name: "Maria Santos", purok: "Purok 1", address: "Street 5" },
  { mobile: "09987654321", password: "juan123", name: "Juan Dela Cruz", purok: "Purok 2", address: "Street 3" },
];

// 🔹 Schedule data
const schedulesByPurok = {
  "Purok 1": [
    { day: "Monday", type: "Biodegradable", time: "6:00 AM", color: "green" },
    { day: "Wednesday", type: "Recyclables", time: "6:00 AM", color: "blue" },
    { day: "Friday", type: "Residual", time: "6:00 AM", color: "gray" },
  ],
  "Purok 2": [
    { day: "Tuesday", type: "Biodegradable", time: "6:00 AM", color: "green" },
    { day: "Thursday", type: "Recyclables", time: "6:00 AM", color: "blue" },
    { day: "Saturday", type: "Residual", time: "6:00 AM", color: "gray" },
  ],
  "Purok 3": [
    { day: "Monday", type: "Biodegradable", time: "6:30 AM", color: "green" },
    { day: "Thursday", type: "Recyclables", time: "6:30 AM", color: "blue" },
    { day: "Saturday", type: "Residual", time: "6:30 AM", color: "gray" },
  ],
  "Commercial": [
    { day: "Tuesday", type: "Mixed Waste", time: "5:00 AM", color: "yellow" },
    { day: "Friday", type: "Mixed Waste", time: "5:00 AM", color: "yellow" },
  ],
};

export default function Residents() {
  const [activeTab, setActiveTab] = useState("home");
  const [showProfile, setShowProfile] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [feedback, setFeedback] = useState([]);

  // 🔹 Load from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const data = localStorage.getItem("residentData");
    if (data) {
      const parsed = JSON.parse(data);
      setCurrentUser(parsed.user);
      setReports(parsed.reports || []);
      setFeedback(parsed.feedback || []);
    } else {
      setCurrentUser({ name: "Guest User", purok: "Purok 1", mobile: "Guest", address: "Demo" });
    }
  }, []);

  // 🔹 Save to localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (currentUser) {
      localStorage.setItem("residentData", JSON.stringify({ user: currentUser, reports, feedback }));
    }
  }, [currentUser, reports, feedback]);

  // 🔹 Get next collection
  const getNextCollection = () => {
    if (!currentUser) return null;
    const schedule = schedulesByPurok[currentUser.purok] || [];
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = new Date().getDay();

    for (let i = 0; i < 7; i++) {
      const checkDay = (today + i) % 7;
      const found = schedule.find(s => s.day === days[checkDay]);
      if (found) {
        return {
          ...found,
          label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : found.day,
        };
      }
    }
    return null;
  };

  const nextCollection = getNextCollection();

  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 pb-6 pt-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">🏘️</div>
            <div>
              <h1 className="text-xl font-bold">Hello, {currentUser?.name?.split(" ")[0]}</h1>
              <p className="text-white/80 text-sm">{currentUser?.purok}</p>
            </div>
          </div>
          <button
            onClick={() => setShowProfile(true)}
            className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"
          >
            👤
          </button>
        </div>

        {nextCollection && (
          <div className="bg-white/95 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between text-gray-800">
              <div>
                <p className="text-sm text-gray-600">Next Collection</p>
                <p className="text-xl font-bold text-indigo-600">
                  {nextCollection.label}, {nextCollection.time}
                </p>
                <p className="text-sm text-gray-600">{nextCollection.type}</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">🗑️</div>
            </div>
          </div>
        )}
      </header>

      {/* Tabs */}
      <main className="px-4 py-6 space-y-6">
        {activeTab === "home" && <HomeTab setActiveTab={setActiveTab} />}
        {activeTab === "schedule" && (
          <ScheduleTab currentUser={currentUser} schedulesByPurok={schedulesByPurok} />
        )}
        {activeTab === "reports" && <ReportsTab reports={reports} setReports={setReports} />}
        {activeTab === "feedback" && <FeedbackTab feedback={feedback} setFeedback={setFeedback} />}
        {activeTab === "education" && <EducationTab />} {/* ✅ match lowercase */}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2">
        {[
          { key: "home", label: "Home", icon: "🏠" },
          { key: "schedule", label: "Schedule", icon: "📅" },
          { key: "reports", label: "Reports", icon: "📢" },
          { key: "feedback", label: "Feedback", icon: "💬" },
          { key: "education", label: "Education", icon: "📚" },
        ].map(tab => (
          <button
            key={tab.key}
            className={`flex flex-col items-center p-2 ${
              activeTab === tab.key ? "text-indigo-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            <span>{tab.icon}</span>
            <span className="text-xs">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Modals */}
      {showProfile && (
        <ProfileModal
          user={currentUser}
          setUser={setCurrentUser}
          onClose={() => setShowProfile(false)}
        />
      )}
      {showEmergency && <EmergencyModal onClose={() => setShowEmergency(false)} />}
    </div>
  );
}
