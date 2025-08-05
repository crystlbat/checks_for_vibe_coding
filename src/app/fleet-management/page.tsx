
"use client";
import Sidebar from "../../components/Sidebar";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// Dummy CSV parsing (replace with real CSV loader in production)
const raw = `Country,VIN-Chassis Number,License Plate No.,Car Manufacture,Vehicle Manufacture,Vehicle Model,User Name,User Role,User Organization\nGermany,JASDFB254034R,XPK 3187,Geely,Renault,Clio V,Sarah,Auditor,TransFleet EU\nGreece,JASDFB254034R,XPK 7185,Volkswagen Group,Volkswagen,Panda Hybrid,Sarah,Logistics,DriveSecure\nFrance,JASDFB254034R,XPK 3300,Geely,Volvo,XC60 PHEV T6 2.0,Maria,Logistics,DriveSecure\nGermany,JASDFB254034R,XPK 4650,Renault,Volvo,XC60 PHEV T6 2.0,Sophie,Logistics,Hudson Logistics\nSpain,JASDFB254034R,XPK 9101,Geely,Fiat,Panda Hybrid,Luca,Auditor,TransFleet EU\nGermany,JASDFB254034R,XPK 7463,Renault,Toyota,XC60 PHEV T6 2.0,Maria,Fleet Manager,EuroFleet Ops\nGermany,JASDFB254034R,XPK 3375,Geely,Toyota,Clio V,Maria,Logistics,TransFleet EU\nGermany,JASDFB254034R,XPK 5222,Toyota Group,Volvo,XC60 PHEV T6 2.0,John,Logistics,Hudson Logistics\nItaly,JASDFB254034R,XPK 3766,Fiat,Volvo,YARIS CROSS,Sophie,Technician,EuroFleet Ops\nFrance,JASDFB254034R,XPK 7423,Geely,Renault,XC60 PHEV T6 2.0,Maria,Technician,DriveSecure\nGreece,JASDFB254034R,XPK 5324,Volkswagen Group,Volvo,Panda Hybrid,Maria,Fleet Manager,AutoMobility Inc.\nGreece,JASDFB254034R,XPK 9263,Volkswagen Group,Volvo,XC60 PHEV T6 2.0,Sarah,Fleet Manager,EuroFleet Ops\nItaly,JASDFB254034R,XPK 9429,Volkswagen Group,Toyota,Clio V,Maria,Admin,EuroFleet Ops\nFrance,JASDFB254034R,XPK 2250,Geely,Volvo,YARIS CROSS,Luca,Auditor,DriveSecure\nGermany,JASDFB254034R,XPK 7210,Geely,Volkswagen,Golf 8,Luca,Fleet Manager,EuroFleet Ops\nGermany,JASDFB254034R,XPK 6386,Volkswagen Group,Volkswagen,YARIS CROSS,Maria,Auditor,DriveSecure\nSpain,JASDFB254034R,XPK 2129,Fiat,Renault,Golf 8,Luca,Logistics,AutoMobility Inc.\nItaly,JASDFB254034R,XPK 9677,Renault,Renault,Panda Hybrid,Sarah,Auditor,DriveSecure\nFrance,JASDFB254034R,XPK 9459,Fiat,Fiat,Panda Hybrid,John,Logistics,TransFleet EU\nGermany,JASDFB254034R,XPK 3645,Toyota Group,Toyota,Golf 8,Maria,Admin,Hudson Logistics\nItaly,JASDFB254034R,XPK 1830,Toyota Group,Volkswagen,YARIS CROSS,Luca,Technician,Hudson Logistics\nGreece,JASDFB254034R,XPK 4512,Toyota Group,Renault,YARIS CROSS,Sarah,Technician,TransFleet EU\nGermany,JASDFB254034R,XPK 6242,Geely,Toyota,Panda Hybrid,Maria,Auditor,DriveSecure\nGermany,JASDFB254034R,XPK 3031,Fiat,Fiat,Panda Hybrid,Sarah,Auditor,AutoMobility Inc.\nItaly,JASDFB254034R,XPK 8215,Renault,Toyota,XC60 PHEV T6 2.0,Sophie,Auditor,DriveSecure`;

function parseCSV(str: string) {
  const [header, ...rows] = str.split("\n");
  const keys = header.split(",");
  return rows.map((row) => {
    const values = row.split(",");
    return Object.fromEntries(keys.map((k, i) => [k, values[i]]));
  });
}


const data = parseCSV(raw);

export default function FleetManagement() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [country, setCountry] = useState("");
  const [role, setRole] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState(0);
  const tabNames = ["Country Data", "All Cars", "Import Management"];

  // On mount, read tab/country from query params
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    const countryParam = searchParams.get("country");
    if (tabParam && !isNaN(Number(tabParam))) setTab(Number(tabParam));
    if (countryParam) setCountry(countryParam);
  }, [searchParams]);

  const countries = useMemo(() => Array.from(new Set(data.map((d: any) => d["Country"]))).sort(), []);
  const roles = useMemo(() => Array.from(new Set(data.map((d: any) => d["User Role"]))).sort(), []);

  const filtered = data.filter((row: any) =>
    (!country || row["Country"] === country) &&
    (!role || row["User Role"] === role) &&
    (!search || Object.values(row).some((v: any) => typeof v === "string" && v.toLowerCase().includes(search.toLowerCase()))));

  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-[#0a1626] text-white">
      <Sidebar />
      <main className="p-8">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-4">Fleet Management</h1>
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabNames.map((name, idx) => (
            <button
              key={name}
              onClick={() => setTab(idx)}
              className={`px-4 py-2 rounded-t-lg font-semibold focus:outline-none transition-colors ${tab === idx ? "bg-[#22305a] text-white" : "bg-[#14213d] text-gray-300 hover:bg-[#22305a]"}`}
            >
              {name}
            </button>
          ))}
        </div>
        {/* Infographics */}
        <div className="flex gap-6 mb-8">
          <div className="flex-1 bg-[#22305a] rounded-lg p-6 flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Total Vehicles</span>
            <span className="text-2xl font-bold">24</span>
          </div>
          <div className="flex-1 bg-[#22305a] rounded-lg p-6 flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Unique Countries</span>
            <span className="text-2xl font-bold">{countries.length}</span>
          </div>
          <div className="flex-1 bg-[#22305a] rounded-lg p-6 flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">Fleet Managers</span>
            <span className="text-2xl font-bold">{roles.includes("Fleet Manager") ? filtered.filter((r: any) => r["User Role"] === "Fleet Manager").length : 0}</span>
          </div>
        </div>
        {/* Tab Content */}
        {tab === 0 && (
          <>
            {/* Country Data Section Title */}
            <div className="mb-6 flex flex-col items-start justify-between md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-1 tracking-tight">Country Overview</h2>
                <p className="text-gray-400 text-sm md:text-base">Click a country to view its fleet data below.</p>
              </div>
            </div>
            {/* Country grid - flex row, fixed width, centered, no spill */}
            <div className="w-full max-w-6xl mx-auto mb-10 px-2">
              <div className="flex flex-wrap justify-center gap-8">
                {countries.map((c: string) => {
                  const count = data.filter((row: any) => row["Country"] === c).length;
                  return (
                    <button
                      key={c}
                      onClick={() => {
                        // Redirect to All Cars tab with country filter
                        router.push(`/fleet-management?tab=1&country=${encodeURIComponent(c)}`);
                      }}
                      className={`h-40 w-[260px] bg-gradient-to-br from-[#22305a] to-[#1a2235] rounded-2xl shadow-xl flex flex-col items-center justify-center cursor-pointer border-2 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-[#0a1626] ${country === c ? "border-teal-400 ring-2 ring-teal-400" : "border-transparent hover:border-teal-400 hover:scale-[1.03]"}`}
                      style={{ overflow: 'hidden' }}
                    >
                      <span className="text-lg md:text-xl font-semibold mb-2 text-gray-200 group-hover:text-teal-300 transition-colors text-center truncate w-full px-2">{c}</span>
                      <span className="text-4xl md:text-5xl font-extrabold mb-1 text-white drop-shadow-lg truncate w-full">{count}</span>
                      <span className="text-xs md:text-sm text-gray-400 tracking-wide">Cars</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
        {/* Filters and Table: only show for All Cars and Import Management tabs */}
        {(tab === 1 || tab === 2) && (
          <>
            <div id="country-table-section" className="flex flex-wrap gap-4 mb-6 items-center">
              <select value={country} onChange={e => setCountry(e.target.value)} className="bg-[#14213d] text-white rounded px-3 py-2">
                <option value="">All Countries</option>
                {countries.map((c: string) => <option key={c}>{c}</option>)}
              </select>
              <select value={role} onChange={e => setRole(e.target.value)} className="bg-[#14213d] text-white rounded px-3 py-2">
                <option value="">All Roles</option>
                {roles.map((r: string) => <option key={r}>{r}</option>)}
              </select>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="bg-[#14213d] text-white rounded px-3 py-2 flex-1 min-w-[200px]" />
              <button className="ml-auto bg-teal-400 text-[#0a1626] px-4 py-2 rounded font-semibold hover:bg-teal-300 transition-colors">New Vehicle</button>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#22305a] bg-[#14213d]">
              <table className="min-w-full text-sm">
                <thead className="bg-[#22305a] text-gray-200">
                  <tr>
                    {Object.keys(data[0]).map((key: string) => (
                      <th key={key} className="p-3 font-semibold text-left whitespace-nowrap">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row: any, i: number) => (
                    <tr
                      key={i}
                      className="border-t border-[#22305a] hover:bg-[#1a2235] cursor-pointer"
                      onClick={() => window.location.href = `/fleet-management/${encodeURIComponent(row["VIN-Chassis Number"])}`}
                    >
                      {Object.values(row).map((v: any, j: number) => (
                        <td key={j} className="p-3 whitespace-nowrap">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
