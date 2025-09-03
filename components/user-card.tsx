"use client";
import { IUser } from "@/types/types";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

export default function UserCard({ user }: { user: IUser }) {
  // console.log(user);

  const containerVarients = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const childVarients = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="max-w-6xl mx-auto w-full shadow-md bg-gray-100 p-5 rounded-2xl">
      <div className="header flex items-center justify-between w-full">
        <motion.div
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            className="flex items-center gap-x-1 py-2 px-3 rounded bg-gray-300 w-fit hover:bg-gray-400 hover:duration-300"
            href={"/"}
          >
            <ArrowLeft size={18} />{" "}
            <span className="font-medium">Back to Users</span>
          </Link>
        </motion.div>

        <motion.h1
          initial={{ x: 70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-semibold text-gray-800"
        >
          User Details
        </motion.h1>
      </div>

      <div className="content mt-10 grid md:grid-cols-2 gap-6 grid-rows-1">
        <div className="bg-gray-200 p-6 rounded-2xl">
          <motion.h1
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="font-semibold text-xl"
          >
            Personal Information
          </motion.h1>
          <motion.div
            variants={containerVarients}
            initial="hidden"
            animate="visible"
            className="mt-6 flex flex-col gap-y-4"
          >
            <motion.div
              variants={childVarients}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className=""
            >
              <label className=" opacity-80" htmlFor="name">
                Name
              </label>
              <p className="font-medium">{user.name}</p>
            </motion.div>
            <motion.div
              className=""
              variants={childVarients}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <label className=" opacity-80" htmlFor="username">
                Username
              </label>
              <p className="font-medium">@{user.username}</p>
            </motion.div>
            <motion.div
              className=""
              variants={childVarients}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <label className=" opacity-80" htmlFor="email">
                Email
              </label>
              <p className="font-medium">{user.email}</p>
            </motion.div>
            <motion.div
              className=""
              variants={childVarients}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <label className=" opacity-80" htmlFor="phone">
                Phone
              </label>
              <p className="font-medium">{user.phone}</p>
            </motion.div>
            <motion.div
              variants={childVarients}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className=""
            >
              <label className=" opacity-80" htmlFor="website">
                Website
              </label>
              <a
                href={`http://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                <p className="font-medium">{user.website}</p>
              </a>
            </motion.div>
          </motion.div>
        </div>
        <div className="bg-gray-200 p-6 rounded-2xl">
          <motion.h1
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="font-semibold text-xl"
          >
            Address
          </motion.h1>
          <motion.div
            variants={containerVarients}
            animate="visible"
            initial="hidden"
            className="mt-6 flex flex-col gap-y-4"
          >
            <motion.div
              transition={{ duration: 0.4, ease: "easeOut" }}
              variants={childVarients}
              className=""
            >
              <label className=" opacity-80" htmlFor="street">
                Street
              </label>
              <p className="font-medium">{user.address.street}</p>
            </motion.div>
            <motion.div
              transition={{ duration: 0.4, ease: "easeOut" }}
              variants={childVarients}
              className=""
            >
              <label className=" opacity-80" htmlFor="suite">
                Suite
              </label>
              <p className="font-medium">@{user.address.suite}</p>
            </motion.div>
            <motion.div
              transition={{ duration: 0.4, ease: "easeOut" }}
              variants={childVarients}
              className=""
            >
              <label className=" opacity-80" htmlFor="city">
                City
              </label>
              <p className="font-medium">{user.address.city}</p>
            </motion.div>
            <motion.div
              transition={{ duration: 0.4, ease: "easeOut" }}
              variants={childVarients}
              className=""
            >
              <label className=" opacity-80" htmlFor="zipcode">
                Zipcode
              </label>
              <p className="font-medium">{user.address.zipcode}</p>
            </motion.div>
            <motion.div
              transition={{ duration: 0.4, ease: "easeOut" }}
              variants={childVarients}
              className=""
            >
              <label className=" opacity-80" htmlFor="geo-location">
                Geo Location
              </label>

              <p className="font-medium">
                {user.address.geo.lat}, {user.address.geo.lng}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="footer mt-8 bg-gray-200 p-5 rounded-2xl">
        <div className="">
          <motion.h1
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-xl font-semibold"
          >
            Company
          </motion.h1>
        </div>
        <motion.div
          variants={containerVarients}
          animate="visible"
          initial="hidden"
          className="grid grid-rows-1 gap-5 md:grid-cols-3 mt-4"
        >
          <motion.div
            variants={childVarients}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className=""
          >
            <label className="opacity-80" htmlFor="company-name">
              Company name
            </label>
            <p className="font-medium">{user.company.name}</p>
          </motion.div>
          <motion.div
            variants={childVarients}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className=""
          >
            <label className=" opacity-80" htmlFor="catch-phase">
              Catch phase
            </label>
            <p className="font-medium">{user.company.catchPhrase}</p>
          </motion.div>
          <motion.div
            variants={childVarients}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className=""
          >
            <label className=" opacity-80" htmlFor="business">
              Business
            </label>
            <p className="font-medium">{user.company.bs}</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
