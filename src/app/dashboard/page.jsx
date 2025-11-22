"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

// ApexCharts ديناميكي لأن Next.js
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function Dashboard() {
  const [sensor, setSensor] = useState({});
  const [actuator, setActuator] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);
  const [series, setSeries] = useState([]);

  const green = "w-full py-2 bg-green-700 text-white rounded hover:bg-green-800 transition shadow";
  const red = "w-full py-2 bg-red-700 text-white rounded hover:bg-red-800 transition shadow";

  // تثبيت البيانات للعرض التقديمي مرة واحدة
  useEffect(() => {
    const generateMockData = (min, max, points = 20) => {
      return Array.from({ length: points }, () =>
        parseFloat((Math.random() * (max - min) + min).toFixed(2))
      );
    };

    setSeries([
      { name: "Temperature", data: generateMockData(20, 30, 20) },
      { name: "Humidity", data: generateMockData(50, 70, 20) },
      { name: "pH", data: generateMockData(6.5, 7.5, 20) },
    ]);
  }, []);

  const fetchSensor = async () => {
    const res = await fetch("/api/sensor");
    const data = await res.json();
    setSensor(data);
  };

  const fetchActuator = async () => {
    const res = await fetch("/api/actuator");
    const data = await res.json();
    setActuator(data);
  };

  useEffect(() => {
    fetchSensor();
    fetchActuator();
    const interval = setInterval(fetchSensor, 2000);
    return () => clearInterval(interval);
  }, []);

  const updateActuator = async (key) => {
    const newState = { [key]: !actuator[key] };
    const res = await fetch("/api/actuator", {
      method: "POST",
      body: JSON.stringify(newState)
    });
    const data = await res.json();
    setActuator(data.actuatorState);
  };

  const options = {
    chart: { id: "time-series-chart", type: "line", zoom: { enabled: false } },
    xaxis: { categories: Array.from({ length: 20 }, (_, i) => `${i * 0.5}h`) },
    stroke: { curve: "smooth" },
    markers: { size: 4 },
    legend: { position: "top" },
    colors: ["#e63946", "#457b9d", "#2a9d8f"]
  };

  return (
    <>
      {/* ========= NAVBAR ========= */}
      <nav className="fixed top-0 left-0 w-full h-16 bg-white shadow-xl border-b z-50 flex items-center px-4">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-black text-2xl p-2">☰</button>
        <img src="/NabtaX_Logo.png" alt="Logo" className="h-10 w-auto ml-auto" />
      </nav>

      <div className="relative min-h-screen bg-gray-100 text-black">

        {/* ====== SIDEBAR ====== */}
        <div className={`
          fixed left-0 w-64 h-[calc(100vh-4rem)]
          top-16 bg-white shadow-2xl z-40
          transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}>
          <img src="/NabtaX_Logo.png" alt="Logo" className="w-32 h-32 mx-auto mt-6 mb-4" />
          <div className="flex flex-col items-center mt-10">
            <Link href="/dashboard" className="p-3 w-full text-center bg-white text-black hover:bg-gray-200 shadow border-t border-gray-200" onClick={() => setMenuOpen(false)}>Dashboard</Link>
            <Link href="/market" className="p-3 w-full text-center bg-white text-black hover:bg-gray-200 shadow border-t border-gray-200" onClick={() => setMenuOpen(false)}>Market</Link>
            <Link href="/login" className="p-3 w-full text-center bg-white text-black hover:text-white hover:bg-red-700 border-t border-gray-200">Logout</Link>
          </div>
        </div>

        {/* ===== Overlay ===== */}
        {menuOpen && (
          <div className="fixed inset-0 backdrop-blur-sm bg-black/30 z-30" onClick={() => setMenuOpen(false)}></div>
        )}

        {/* ===== MAIN CONTENT ===== */}
        <div className="p-6 pt-24 relative z-20">
          <h1 className="text-3xl font-bold mb-6">My Garden</h1>

          {/* SENSOR DATA */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <h2 className="text-2xl font-bold mb-4">Sensor Readings</h2>
            {sensor.data ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {sensor.data.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg bg-gray-50 shadow-sm">
                    <p className="font-semibold">{item.type}</p>
                    <p className="text-xl">{item.value}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>Loading...</p>
            )}
            <p className="mt-4 text-sm text-gray-500">
              Updated: {sensor.timestamp ? new Date(sensor.timestamp).toLocaleTimeString() : "—"}
            </p>
          </div>

          {/* MOCK GRAPH */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <h2 className="text-2xl font-bold mb-4">Sensor Trends Over Time</h2>
            <Chart options={options} series={series} type="line" height={300} />
          </div>

          {/* ACTUATORS */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Actuators</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button className={actuator.pump ? green : red} onClick={() => updateActuator("pump")}>Pump</button>
              <button className={actuator.fan ? green : red} onClick={() => updateActuator("fan")}>Fan</button>
              <button className={actuator.led ? green : red} onClick={() => updateActuator("led")}>LED</button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
