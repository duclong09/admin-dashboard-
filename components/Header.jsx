import Image from "next/image";
import React from "react";
import vie from "../public/image/vie.png";
import admin from "../public/image/admin.jpeg";
import { Bell } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-[#1e2746] shadow-lg border-b border-[#1e2746] mx-4 sm:mx-6 lg:mx-8 mt-4 mb-2 rounded-lg ">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 flex items-center justify-between">
        <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-100">
          Dashboard
        </h1>
        <div className="flex items-center space-x-3 sm:space-x-6">
          <Image
            src={vie}
            alt="country flag"
            width={25}
            height={18}
            className="rounded-full shadow-md cursor-pointer"
          />
          <div className="relative">
            <Bell className="w-5 sm:w-6 sm:h-6  text-gray-300 cursor-pointer hover:text-white" />
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Image
              src={admin}
              alt="admin"
              width={35}
              height={35}
              className="rounded-full border border-gray-600"
            />
            <span className="hidden sm:block text-gray-100 font-medium ">
              Logan
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
