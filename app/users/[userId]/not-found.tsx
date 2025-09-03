import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="p-5">
      <div className="bg-gray-100 shadow-md p-6 grid place-items-center">
        <h1 className="text-red-500 font-semibold text-2xl mb-4">Error</h1>
        <p className="text-gray-700 font-medium mb-5">Failed to fetch users</p>
        <Link href={"/"} className="bg-blue-500 py-1.5 px-4 rounded-lg text-white">Back to users</Link>
      </div>
    </div>
  );
}
