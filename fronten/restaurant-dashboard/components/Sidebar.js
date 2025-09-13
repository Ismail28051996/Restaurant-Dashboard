import Link from "next/link";
import { LayoutDashboard, Award, List } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#1E293B] text-white flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-[#273449]">🍴 Dashboard</div>
      <nav className="p-4 space-y-2">
        <Link href="/" className="flex items-center gap-3 p-2 rounded hover:bg-[#334155]">
          <LayoutDashboard size={18} /> Overview
        </Link>
        <Link href="/" className="flex items-center gap-3 p-2 rounded hover:bg-[#334155]">
          <List size={18} /> Restaurants
        </Link>
        <Link href="/top-restaurants" className="flex items-center gap-3 p-2 rounded hover:bg-[#334155]">
          <Award size={18} /> Top Restaurants
        </Link>
      </nav>
    </aside>
  );
}
