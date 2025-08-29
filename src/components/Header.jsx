import React from "react";
import { FaHeart, FaUser } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ฟังก์ชันสำหรับกด "ค้นหาหอพัก"
  const handleFindStoreClick = () => {
    if (location.pathname === "/") {
      // ถ้าอยู่หน้าแรกแล้ว → เลื่อนลง
      document.getElementById("find-store")?.scrollIntoView({ behavior: "smooth" });
    } else {
      // ถ้าอยู่หน้าที่อื่น → กลับไปหน้าแรก + ส่ง state ไป
      navigate("/", { state: { scrollTo: "find-store" } });
    }
  };

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo + Title */}
        <div className="flex items-center space-x-2">
          <img
            src="/img/lo.jpg"
            alt="Thai Local Food Logo"
            className="w-8 h-8 rounded-md"
          />
          <span className="text-lg font-bold text-gray-900">หอพักดี</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <Link
            to="/"
            className={`hover:text-blue-600 ${
              location.pathname === "/" ? "text-blue-600 font-semibold" : ""
            }`}
          >
            หน้าแรก
          </Link>
          <button onClick={handleFindStoreClick} className="hover:text-blue-600">
            ค้นหาหอพัก
          </button>
          <a href="#about" className="hover:text-blue-600">
            เกี่ยวกับเรา
          </a>
          <Link to="/contact" className="hover:text-blue-600">
            ติดต่อ
          </Link>
        </nav>

        {/* Right-side actions */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-gray-700">
            <FaHeart className="text-gray-500" />
            <span className="text-sm">รายการโปรด</span>
          </div>
          <button className="flex items-center bg-gradient-to-r from-cyan-500 to-green-400 text-white px-4 py-1.5 rounded-md text-sm hover:opacity-90">
            <FaUser className="mr-2" />
            เข้าสู่ระบบ
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
