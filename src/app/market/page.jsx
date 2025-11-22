"use client";
import { useState } from "react";
import Link from "next/link";

export default function Market() {
  const [menuOpen, setMenuOpen] = useState(false);

  // مثال بيانات المحاصيل
  const products = [
    { name: "Cherry Tomatoes", price: "$4/kg", img: "/tomato.jpg" },
    { name: "Lettuce", price: "$2/kg", img: "/Khas.webp" },
    { name: "Basil", price: "$3/bunch", img: "/ryhan.jpg" },
    { name: "Saffron", price: "$15/g", img: "/za3fran.jpg" },
  ];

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
          <div className="flex flex-col items-center mt-10 w-full">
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
          <h1 className="text-3xl font-bold mb-6">Farm Market</h1>

          {/* Grid للمحاصيل */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-lg flex flex-col items-center">
                <img src={item.img} alt={item.name} className="w-32 h-32 object-cover rounded mb-4" />
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="text-gray-600 mb-4">{item.price}</p>

                {/* أزرار التواصل */}
                <div className="flex flex-col gap-2 w-full">
                  {/* زر الإيميل */}
                  <a
                    href={`mailto:shalabys797@gmail.com?subject=Request for ${item.name}`}
                    className="w-full py-2 bg-blue-600 text-white text-center rounded hover:bg-blue-700 transition"
                  >
                   Request via email
                  </a>
                  {/* زر WhatsApp */}
                  <a
                    href={`https://wa.me/201278511498?text=I want request ${item.name}`}
                    target="_blank"
                    className="w-full py-2 bg-green-600 text-white text-center rounded hover:bg-green-700 transition"
                  >
                    Request via WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* قسم للتواصل على المنتجات الغير موجودة */}
          <div className="mt-12 bg-yellow-50 p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Didn't find what you're looking for?</h2>
            <p className="mb-4">You can contact us to request unavailable products:</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="mailto:shalabys797@gmail.com?subject=Request for unavailable product"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Via email
              </a>
              <a
                href="https://wa.me/201278511498?text=I want to request an unavailable product"
                target="_blank"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
              >
                Via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
