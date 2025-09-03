"use client";
import React, { useEffect, useState } from "react";
import { IUser } from "@/types/types";
import UserList from "./user-list";

export default function UserManagement() {
  const [allUsers, setAllUsers] = useState<IUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<IUser[]>([]);
  const [searchedValue, setSearchedValue] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL!);
      const users: IUser[] = await res.json();
      setAllUsers(users);
      setFilteredUsers(users);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!searchedValue.trim()) {
      setErrorMessage("Enter name or email to find users");
      return;
    }

    setErrorMessage(null);

    filterFunction();
    setCurrentPage(1);
  };

  const filterFunction = () => {
    const filter = allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(searchedValue.toLowerCase()) ||
        user.email.toLowerCase().includes(searchedValue.toLowerCase())
    );

    setFilteredUsers(filter);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsersPerPage = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div>
      {/* search input starts */}
      <div className="flex items-center gap-x-2 flex-col md:flex-row gap-y-2.5 md:gap-y-0">
        <input
          className="border border-gray-300 pl-4 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 p-2 w-full rounded-lg"
          placeholder="Search by name or email"
          value={searchedValue}
          onChange={(e) => setSearchedValue(e.target.value)}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-gray-600 w-full md:w-fit text-gray-100 py-2 font-medium px-5 rounded-lg focus:ring-2 focus:ring-offset-2 focus:ring-gray-700 disabled:opacity-50"
        >
          {loading ? "Searching" : "Search"}
        </button>
      </div>
      {/* search input ends */}

      {/* error msg starts */}
      {errorMessage && (
        <div className="mt-2 text-sm text-red-500 font-medium ml-1">
          • {errorMessage}
        </div>
      )}
      {/* error msg ends */}

      {/* User list starts */}
      <UserList data={currentUsersPerPage} loading={loading} />
      {/* User list ends */}

      {/* Paginaion controls starts */}
      <div className="flex gap-2 mt-4 justify-center">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-3 py-1">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
      {/* Paginaion controls ends */}
    </div>
  );
}
