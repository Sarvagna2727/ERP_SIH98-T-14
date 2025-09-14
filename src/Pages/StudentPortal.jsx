import { Link } from "react-router-dom";

const StudentPortal = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Student Self-Service Portal</h2>
      <p className="mb-6 text-gray-600">Access all your academic and personal information here.</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <Link to="/profile" className="p-4 border rounded-lg shadow hover:bg-gray-100">
          👤 My Profile
        </Link>
        <Link to="/results" className="p-4 border rounded-lg shadow hover:bg-gray-100">
          📊 My Results
        </Link>
        <Link to="/fee" className="p-4 border rounded-lg shadow hover:bg-gray-100">
          💳 Fee Payment
        </Link>
        <Link to="/hostel" className="p-4 border rounded-lg shadow hover:bg-gray-100">
          🏠 Hostel Status
        </Link>
        <Link to="/library" className="p-4 border rounded-lg shadow hover:bg-gray-100">
          📚 Library Records
        </Link>
        <Link to="/feedback" className="p-4 border rounded-lg shadow hover:bg-gray-100">
          📝 Feedback
        </Link>
      </div>
    </div>
  );
};

export default StudentPortal;
