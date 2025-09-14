import React from "react";

const StatsCard = ({ title, value, subtitle, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col">
      <span className="text-sm text-slate-500">{title}</span>
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
      <span className="text-xs text-slate-400">{subtitle}</span>
    </div>
  );
};

export default StatsCard;
