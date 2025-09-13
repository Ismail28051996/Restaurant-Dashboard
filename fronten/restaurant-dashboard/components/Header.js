"use client";
import { Bell, UserCircle, LogOut } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-black">Restaurant Analytics</h1>

      <div className="flex items-center gap-6">
        <Bell className="text-gray-600 cursor-pointer" />
        <div className="flex items-center gap-2">
          <UserCircle size={28} className="text-gray-600" />
          <span className="text-black">Admin</span>
        </div>
        <button className="flex items-center gap-1 text-red-600 hover:text-red-800">
          <LogOut size={18} /> Logout
        </button>
      </div>
     
    </header>
  );
}
