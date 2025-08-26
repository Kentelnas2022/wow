"use client";

import { useState } from "react";
import Header from "./components-official/Header";
import NavigationTabs from "./components-official/NavigationTabs";
import Dashboard from "./components-official/Dashboard";
import Schedule from "./components-official/Schedule";
import Routes from "./components-official/Routes";
import SMS from "./components-official/SMS";
import Reports from "./components-official/Reports";
import Education from "./components-official/Education";
import Analytics from "./components-official/Analytics";
import ViewStatus from "./components-official/ViewStatus"; 
import Archive from "./components-official/Archive"; // ✅ new import

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 min-h-screen">
      <Header />
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-4 py-8 space-y-8">
        {activeTab === "Dashboard" && <Dashboard />}
        {activeTab === "Schedule" && <Schedule />}
        {activeTab === "Routes" && <Routes />}
        {activeTab === "SMS Alerts" && <SMS />}
        {activeTab === "Reports" && <Reports />}
        {activeTab === "Education" && <Education />}
        {activeTab === "Analytics" && <Analytics />}
        {activeTab === "ViewStatus" && <ViewStatus />}
        {activeTab === "Archive" && <Archive />} {/* ✅ new page */}
      </main>
    </div>
  );
}
