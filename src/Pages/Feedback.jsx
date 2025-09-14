import React, { useState } from "react";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Student",
    type: "Suggestion",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: send to backend / Google Sheets / Firebase
    console.log("Feedback Submitted:", formData);

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      role: "Student",
      type: "Suggestion",
      message: "",
    });

    setTimeout(() => setSubmitted(false), 3000); // hide after 3s
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📝 Feedback</h1>
      <p className="mb-6 text-gray-600">
        We value your feedback! Please share your thoughts, suggestions, or
        issues below.
      </p>

      {submitted && (
        <div className="p-4 mb-4 text-green-700 bg-green-100 border border-green-300 rounded-lg">
          ✅ Thank you! Your feedback has been submitted.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-xl bg-white p-6 rounded-xl shadow-md border"
      >
        <div>
          <label className="block text-gray-700 font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option>Student</option>
              <option>Faculty</option>
              <option>Administrator</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Feedback Type
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option>Suggestion</option>
              <option>Issue</option>
              <option>Complaint</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
}

export default Feedback;
