import { IUser } from "@/types/types";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Loading from "./loading";

export default function UserList({
  data,
  loading,
}: {
  data: IUser[];
  loading: boolean;
}) {
  const parentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if(loading) return <Loading/>

  return (
    <div className="mt-8 overflow-x-auto">
      <table className="table-fixed min-w-[1000px] w-full border-collapse border border-gray-300">
        <thead className="bg-gray-200">
          <tr className="text-left">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Company</th>
          </tr>
        </thead>
        <motion.tbody
          variants={parentVariants}
          initial="hidden"
          animate="visible"
        >
          {data && data.length > 0 ? (
            data.map((user) => (
              <motion.tr
                variants={childVariants}
                transition={{ duration: 0.4, ease: "easeOut" }}
                key={user.id}
                className="hover:bg-gray-100 p-2 border-b border-b-gray-200"
              >
                <td className="p-3">
                  <Link href={`/users/${user.id}`}>
                    <p>{user.name}</p>
                    <span className="opacity-80 font-medium">
                      @{user.username}
                    </span>
                  </Link>
                </td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.phone}</td>
                <td className="p-3">{user.company.name}</td>
              </motion.tr>
            ))
          ) : (
            <tr>
              <td className="p-3"> No users found</td>
            </tr>
          )}
        </motion.tbody>
      </table>
    </div>
  );
}
