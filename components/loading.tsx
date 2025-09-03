import React from "react";

export default function Loading() {
  return (
    <div className="mt-8 overflow-x-auto">
      <table className="table-fixed min-w-[600px] w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr className="text-left">
            <th className="p-3">
              <div className="h-5 w-28 bg-gray-300 animate-pulse rounded"></div>
            </th>
            <th className="p-3 ">
              <div className="h-5 w-28 bg-gray-300 animate-pulse rounded"></div>
            </th>
            <th className="p-3 ">
              <div className="h-5 w-28 bg-gray-300 animate-pulse rounded"></div>
            </th>
            <th className="p-3">
              <div className="h-5 w-28 bg-gray-300 animate-pulse rounded"></div>
            </th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((n) => (
            <tr key={n}>
              <td className="p-3 ">
                <div className="h-4 w-24 bg-gray-300 animate-pulse rounded"></div>
              </td>
              <td className="p-3 ">
                <div className="h-4 w-40 bg-gray-300 animate-pulse rounded"></div>
              </td>
              <td className="p-3 ">
                <div className="h-4 w-32 bg-gray-300 animate-pulse rounded"></div>
              </td>
              <td className="p-3 ">
                <div className="h-4 w-28 bg-gray-300 animate-pulse rounded"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
