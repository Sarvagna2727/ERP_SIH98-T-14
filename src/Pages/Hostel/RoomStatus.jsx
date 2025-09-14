import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function RoomStatus() {
  const [rooms] = useState([
    { roomNo: "A101", block: "A", floor: 1, type: "Single", capacity: 1, occupied: 1, students: ["S101"] },
    { roomNo: "A102", block: "A", floor: 1, type: "Double", capacity: 2, occupied: 1, students: ["S102"] },
    { roomNo: "B201", block: "B", floor: 2, type: "Double", capacity: 2, occupied: 2, students: ["S201", "S202"] },
    { roomNo: "C301", block: "C", floor: 3, type: "Triple", capacity: 3, occupied: 2, students: ["S301", "S302"] },
    { roomNo: "C302", block: "C", floor: 3, type: "Single", capacity: 1, occupied: 0, students: [] },
  ]);

  // Summary stats
  const totalRooms = rooms.length;
  const totalBeds = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const occupiedBeds = rooms.reduce((sum, r) => sum + r.occupied, 0);
  const availableBeds = totalBeds - occupiedBeds;

  // Pie chart data
  const pieData = [
    { name: "Occupied", value: occupiedBeds },
    { name: "Available", value: availableBeds },
  ];
  const COLORS = ["#0088FE", "#00C49F"];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">🏨 Room Status</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-4 border">
          <h2 className="text-gray-500">Total Rooms</h2>
          <p className="text-2xl font-bold">{totalRooms}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4 border">
          <h2 className="text-gray-500">Total Beds</h2>
          <p className="text-2xl font-bold">{totalBeds}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4 border">
          <h2 className="text-gray-500">Occupied Beds</h2>
          <p className="text-2xl font-bold text-blue-600">{occupiedBeds}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4 border">
          <h2 className="text-gray-500">Available Beds</h2>
          <p className="text-2xl font-bold text-green-600">{availableBeds}</p>
        </div>
      </div>

      {/* Occupancy Chart */}
      <div className="bg-white shadow rounded-lg p-6 mb-8 w-full md:w-1/2">
        <h2 className="text-xl font-semibold mb-4">Occupancy Overview</h2>
        <PieChart width={400} height={250}>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
            label
          >
            {pieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      {/* Room Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Room No</th>
              <th className="px-4 py-2 text-left">Block</th>
              <th className="px-4 py-2 text-left">Floor</th>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-center">Capacity</th>
              <th className="px-4 py-2 text-center">Occupied</th>
              <th className="px-4 py-2 text-center">Available</th>
              <th className="px-4 py-2 text-center">Students</th>
              <th className="px-4 py-2 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room, index) => {
              const available = room.capacity - room.occupied;
              return (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2">{room.roomNo}</td>
                  <td className="px-4 py-2">{room.block}</td>
                  <td className="px-4 py-2">{room.floor}</td>
                  <td className="px-4 py-2">{room.type}</td>
                  <td className="px-4 py-2 text-center">{room.capacity}</td>
                  <td className="px-4 py-2 text-center">{room.occupied}</td>
                  <td className="px-4 py-2 text-center">{available}</td>
                  <td className="px-4 py-2 text-center">
                    {room.students.length > 0
                      ? room.students.join(", ")
                      : "-"}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {available === 0 ? (
                      <span className="px-2 py-1 bg-red-200 text-red-800 rounded">
                        Full
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-green-200 text-green-800 rounded">
                        Available
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RoomStatus;
