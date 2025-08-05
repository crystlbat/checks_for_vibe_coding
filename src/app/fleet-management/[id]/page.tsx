"use client";
import Sidebar from "../../../components/Sidebar";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Dummy CSV parsing (should be shared in real app)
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

export default function CarDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const id = params.id;
  // For demo, use VIN-Chassis Number as id
  const car = data.find((row) => row["VIN-Chassis Number"] === id);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(car || {});

  if (!car) return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-[#0a1626] text-white">
      <Sidebar />
      <main className="p-8 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Car Not Found</h2>
        <button onClick={() => router.back()} className="mt-2 px-4 py-2 bg-[#22305a] rounded text-white">Go Back</button>
      </main>
    </div>
  );

  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-[#0a1626] text-white">
      <Sidebar />
      <main className="p-8 max-w-2xl mx-auto">
        <button onClick={() => router.back()} className="mb-6 px-4 py-2 bg-[#22305a] rounded text-white">← Back</button>
        <div className="bg-[#22305a] rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Car Details</h2>
          <form className="space-y-4">
            {Object.entries(form).map(([key, value]) => (
              <div key={key} className="flex flex-col md:flex-row md:items-center gap-2">
                <label className="w-48 font-semibold text-gray-300">{key}</label>
                {edit ? (
                  <input
                    className="flex-1 bg-[#14213d] text-white rounded px-3 py-2 border border-[#22305a] focus:outline-none focus:ring-2 focus:ring-teal-400"
                    value={value}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  />
                ) : (
                  <span className="flex-1 text-white bg-[#14213d] rounded px-3 py-2">{value}</span>
                )}
              </div>
            ))}
          </form>
          <div className="flex gap-4 mt-8">
            {edit ? (
              <>
                <button className="bg-teal-400 text-[#0a1626] px-6 py-2 rounded font-semibold hover:bg-teal-300 transition-colors" onClick={() => setEdit(false)}>Save</button>
                <button className="bg-gray-500 text-white px-6 py-2 rounded font-semibold hover:bg-gray-400 transition-colors" onClick={() => setEdit(false)}>Cancel</button>
              </>
            ) : (
              <button className="bg-teal-400 text-[#0a1626] px-6 py-2 rounded font-semibold hover:bg-teal-300 transition-colors" onClick={() => setEdit(true)}>Edit</button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
