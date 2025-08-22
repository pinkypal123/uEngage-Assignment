"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaUser } from "react-icons/fa";
import { BsFillFileEarmarkPostFill } from "react-icons/bs";
import { IoMdLogOut } from "react-icons/io";
const menuItems = [
   { id: 2, label: "Manage Users", icon: FaUser, link: "/users" },
  { id: 1, label: "Manage Posts", icon: BsFillFileEarmarkPostFill, link: "/posts" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  return (
    <div
  className={`bg-gray-900 text-gray-200 flex flex-col justify-between transition-all duration-300 w-full md:h-screen 
    md:w-64`}
    >
      <div>
        <div className="flex items-center justify-between p-4 relative">
          <h1 className={`${collapsed ? "hidden" : "block"} font-bold text-lg`}>
            My Logo
          </h1>
        </div>
        <nav className="mt-6">
          {menuItems.map(({ id, label, icon: Icon, link }) => (
            <Link key={id} href={link}>
              <div
                className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-lg mx-2 mb-2 transition ${
                  pathname.includes(link)
                    ? "bg-gray-700 text-white"
                    : "hover:bg-gray-800"
                }`}
              >
                <Icon size={22} />
                {!collapsed && <span className="text-sm">{label}</span>}
              </div>
            </Link>
          ))}
        </nav>
      </div>

      <div className="mb-4">
        <Link  href='/'>
        <div
          className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-lg mx-2 hover:bg-gray-800`}
        >
          
          <IoMdLogOut size={22} />
        <span className="text-sm">Logout</span>
         
        </div>
         </Link>
      </div>
    </div>
  );
}
