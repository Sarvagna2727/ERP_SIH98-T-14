import React from "react";
import StatsCard from "../components/StatsCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";

const DashboardHome = () => {
  const admissionsData = [
    { month: "Jan", students: 40 },
    { month: "Feb", students: 60 },
    { month: "Mar", students: 80 },
    { month: "Apr", students: 50 },
  ];

  const feeData = [
    { name: "Semester Fee", value: 60 },
    { name: "Hostel Fee", value: 25 },
    { name: "Exam Fee", value: 10 },
    { name: "Other", value: 5 },
  ];

  const COLORS = ["#6366f1", "#22c55e", "#f43f5e", "#facc15"];

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Welcome to ERP Dashboard</h1>
      <p className="text-sm text-slate-500 mb-6">
        Manage admissions, fees, hostel allocations, exams, and more — all in one place.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatsCard title="Admissions (Open)" value="320" subtitle="New this semester" color="text-indigo-600" />
        <StatsCard title="Hostel Rooms" value="120 / 150" subtitle="Occupied" color="text-green-600" />
        <StatsCard title="Fee Collection" value="₹ 2.4L" subtitle="This Month" color="text-rose-600" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-xl shadow-md p-4">
          <h2 className="text-sm font-semibold mb-2">Admissions Trend</h2>
          <BarChart width={400} height={250} data={admissionsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="students" fill="#6366f1" />
          </BarChart>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl shadow-md p-4">
          <h2 className="text-sm font-semibold mb-2">Fee Collection Breakdown</h2>
          <PieChart width={400} height={250}>
            <Pie data={feeData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
              {feeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
