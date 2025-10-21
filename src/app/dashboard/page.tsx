"use client";
import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-700">
        Please log in to access the dashboard.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-20">
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome, {user.name || "User"} 👋
      </h1>
      <p className="mt-3 text-gray-600">Email: {user.email}</p>
    </div>
  );
};

export default Dashboard;
