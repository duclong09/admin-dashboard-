"use client";
import {
  Bell,
  DollarSign,
  House,
  Info,
  Mail,
  Menu,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users,
} from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import sidebarData from "../public/data/data";

const ICONS = {
  House,
  DollarSign,
  ShoppingBag,
  ShoppingCart,
  Mail,
  Users,
  Bell,
  Settings,
  Info,
};

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [sidebarItems, setSidebarItems] = useState([]);
  const pathname = usePathname();

  useEffect(() => {
    setSidebarItems(sidebarData.sidebarItems);
    console.log("Sidebar items:", sidebarData.sidebarItems);
    console.log("Icons object:", ICONS);
    // fetch("/data/data.json")
    //   .then((res) => res.json())
    //   .then((data) => setSidebarItems(data.sidebarItems));
  }, []);
  return (
    <div
      className={`relative z-10 transition-all duration-300 ease-in-out flex-shrink-0 ${
        isSidebarOpen ? "w-64" : "w-28"
      }`}
    >
      <div className="h-full bg-[#1e2ca7] backdrop-blur-md p-4 flex flex-col border-r border-[#1e2ca7]">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-full hover:bg-[#1e2746] transition-colors max-w-fit cursor-pointer"
        >
          <Menu size={24} />
        </button>
        <nav className="mt-8 flex-grow">
          {sidebarItems.map((item) => {
            const IconComponent = ICONS[item.icon];
            return (
              <Link key={item.name} href={item.href}>
                <div
                  className={`flex items-center p-4 text-sm font-medium rounded-lg hover:bg-[#1e2746] transition-colors mb-2 ${
                    pathname === item.href ? "bg-[#1e2746]" : ""
                  }`}
                >
                  <IconComponent size={20} style={{ minWidth: "20px" }} />
                  {isSidebarOpen && (
                    <span className="ml-4 whitespace-nowrap">{item.name}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
