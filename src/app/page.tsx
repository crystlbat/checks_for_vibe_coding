"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Home() {
  const pathname = usePathname();
  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-[#0a1626] text-white">
      {/* Sidebar */}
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
      {/* Main Content - Dashboard */}
      <main className="relative p-8 bg-[#0a1626] min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        {/* Top Controls: Date Filter & Export */}
        <div className="mb-8 bg-[#14213d] rounded-lg p-4 flex items-center gap-4 shadow-sm">
          <label className="flex items-center gap-2 text-sm text-gray-300">
            Date:
            <input type="date" className="bg-[#22305a] border border-[#22305a] rounded px-2 py-1 text-white" />
          </label>
          <button className="ml-auto bg-teal-400 text-[#0a1626] px-4 py-2 rounded font-semibold hover:bg-teal-300 transition-colors">Export</button>
        </div>
        {/* Info Cards Container */}
        <div className="mb-8 bg-[#14213d] rounded-lg p-6 flex gap-6 shadow-sm">
          <div className="flex-1 bg-[#22305a] rounded-lg p-6 flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Orders</span>
            <span className="text-2xl font-bold">1,234</span>
          </div>
          <div className="flex-1 bg-[#22305a] rounded-lg p-6 flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Revenue</span>
            <span className="text-2xl font-bold">$56,789</span>
          </div>
          <div className="flex-1 bg-[#22305a] rounded-lg p-6 flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Uptime</span>
            <span className="text-2xl font-bold">98%</span>
          </div>
        </div>
        {/* Graphs Container with vertical scroll and 3 per row */}
        <div className="bg-[#14213d] rounded-lg p-6 shadow-sm max-h-96 overflow-y-auto">
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-[#22305a] rounded-lg p-6 h-48 flex items-center justify-center text-gray-400">Graph 1</div>
            <div className="bg-[#22305a] rounded-lg p-6 h-48 flex items-center justify-center text-gray-400">Graph 2</div>
            <div className="bg-[#22305a] rounded-lg p-6 h-48 flex items-center justify-center text-gray-400">Graph 3</div>
            <div className="bg-[#22305a] rounded-lg p-6 h-48 flex items-center justify-center text-gray-400">Graph 4</div>
            <div className="bg-[#22305a] rounded-lg p-6 h-48 flex items-center justify-center text-gray-400">Graph 5</div>
            <div className="bg-[#22305a] rounded-lg p-6 h-48 flex items-center justify-center text-gray-400">Graph 6</div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
