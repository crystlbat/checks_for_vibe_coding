"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex flex-col justify-between min-h-screen bg-[#14213d] p-4 border-r border-[#1f2a40]">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold text-lg">H</div>
          <span className="font-bold text-xl tracking-wide">Hudson</span>
        </div>
        {/* Nav */}
        <nav className="flex flex-col gap-2">
          <Link href="/" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${pathname === "/" ? "bg-[#22305a] text-white" : "bg-[#1a2235] hover:bg-[#22305a]"}`}>Dashboard</Link>
          <Link href="/fleet-management" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${pathname.startsWith("/fleet-management") ? "bg-[#22305a] text-white" : "bg-[#1a2235] hover:bg-[#22305a]"}`}>Fleet Management</Link>
          <Link href="/mileage-tracking" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${pathname.startsWith("/mileage-tracking") ? "bg-[#22305a] text-white" : "bg-[#1a2235] hover:bg-[#22305a]"}`}>Mileage Tracking</Link>
          <Link href="/workflow-execution" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${pathname.startsWith("/workflow-execution") ? "bg-[#22305a] text-white" : "bg-[#1a2235] hover:bg-[#22305a]"}`}>Workflow Execution</Link>
          <Link href="/reporting" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${pathname.startsWith("/reporting") ? "bg-[#22305a] text-white" : "bg-[#1a2235] hover:bg-[#22305a]"}`}>Reporting</Link>
        </nav>
      </div>
      {/* User Profile */}
      <div className="flex items-center gap-3 p-3 bg-[#1a2235] rounded-lg mt-8">
        <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-lg font-bold">S</div>
        <div>
          <div className="font-semibold">Sarah</div>
          <div className="text-xs text-gray-300">Admin</div>
        </div>
      </div>
    </aside>
  );
}
