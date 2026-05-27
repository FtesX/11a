"use client";
import { useState } from "react";
import datajson from "../../utils/data.json";

export default function ListPage() {
  const [search, setSearch] = useState("");
  const filteredUsers = datajson.filter((item) =>
    `${item.first_name} ${item.last_name}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  return (
    <div className="min-h-screen flex justify-center py-12 bg-gray-50">
      <div className="w-[1100px]">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          User List
        </h1>
        <div className="flex justify-center mb-10">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-[400px] px-5 py-3 border border-gray-300 rounded-2xl outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div className="grid grid-cols-3 gap-8">
          {filteredUsers.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {item.first_name} {item.last_name}
                </h2>
                <span className="text-xs font-semibold text-white bg-blue-500 px-3 py-1 rounded-full">
                  {item.type}
                </span>
              </div>
              <div className="flex justify-center mb-4">
                <img
                  src={item.image}
                  alt=""
                  className="w-24 h-24 rounded-full object-cover"
                />
              </div>
              <div className="text-sm text-gray-600 space-y-2">
                <p>
                  <span className="font-medium text-gray-800">Age:</span>{" "}
                  {item.age}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Email:</span>{" "}
                  {item.email}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Country:</span>{" "}
                  {item.country}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Points:</span>{" "}
                  {item.point}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Created:</span>{" "}
                  {item.created_at}
                </p>
              </div>
              <div className="flex justify-start mb-4 mt-4">
                <img
                  src={item.item}
                  alt=""
                  className="w-24 h-24 object-cover"
                />
              </div>
              <button
                className="mt-5 w-full bg-black text-white py-2 rounded-xl text-sm font-medium hover:bg-gray-800 transition"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
        {filteredUsers.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No Result.
          </p>
        )}
      </div>
    </div>
  );
}