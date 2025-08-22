"use client";
import Sidebar from "./Sidebar";
import { Provider } from "react-redux";

import { usePathname } from "next/navigation";
import { store } from "@/app/redux/store";
export default function Layout({ children }) {
    const pathname = usePathname();

  // Check if we are on the login (home) page
  const isLoginPage = pathname === "/";
  return (
    <div className="flex flex-col md:flex-row md:h-screen">
  {/* Sidebar */}
  {!isLoginPage && (
        <div className="w-full md:w-64">
          <Sidebar />
        </div>
      )}

  {/* Right content */}
  <main className="flex-1 bg-gray-100 p-6 overflow-y-auto h-[calc(100vh-4rem)] md:h-screen">
    <Provider store={store}>{children}</Provider>
  </main>
</div>
  );
}
