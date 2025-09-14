import React, { useState } from "react";

function Library() {
  const [books] = useState([
    { id: 1, title: "Introduction to Algorithms", author: "Cormen", category: "Computer Science", year: 2009, available: true },
    { id: 2, title: "Database System Concepts", author: "Silberschatz", category: "Databases", year: 2010, available: false },
    { id: 3, title: "Operating System Concepts", author: "Galvin", category: "Operating Systems", year: 2012, available: true },
    { id: 4, title: "Artificial Intelligence: A Modern Approach", author: "Russell & Norvig", category: "AI", year: 2021, available: true },
    { id: 5, title: "Computer Networks", author: "Tanenbaum", category: "Networking", year: 2017, available: false },
    { id: 6, title: "Modern Control Engineering", author: "Ogata", category: "Electronics", year: 2014, available: true },
    { id: 7, title: "Digital Signal Processing", author: "Proakis", category: "Electronics", year: 2013, available: true },
    { id: 8, title: "Clean Code", author: "Robert C. Martin", category: "Software Engineering", year: 2008, available: false },
    { id: 9, title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Software Engineering", year: 2019, available: true },
    { id: 10, title: "Machine Learning", author: "Tom Mitchell", category: "AI", year: 1997, available: true },
  ]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📚 Library</h1>
      <p className="mb-6 text-gray-600">
        Browse available books, check availability, and manage issued books.
      </p>

      <table className="w-full border border-gray-200 rounded-lg overflow-hidden shadow-md">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Title</th>
            <th className="p-3 border">Author</th>
            <th className="p-3 border">Category</th>
            <th className="p-3 border">Year</th>
            <th className="p-3 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="p-3 border">{book.id}</td>
              <td className="p-3 border">{book.title}</td>
              <td className="p-3 border">{book.author}</td>
              <td className="p-3 border">{book.category}</td>
              <td className="p-3 border">{book.year}</td>
              <td
                className={`p-3 border font-semibold ${
                  book.available ? "text-green-600" : "text-red-600"
                }`}
              >
                {book.available ? "Available" : "Issued"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Library;
