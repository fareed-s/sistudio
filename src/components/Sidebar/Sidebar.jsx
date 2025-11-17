import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/logo/Link.svg";
import {
  HiHome,
  HiPhotograph,
  HiTemplate,
  HiSparkles,
  HiMenu,
  HiX,
} from "react-icons/hi";
import { FaShirt } from "react-icons/fa6";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: "/", icon: HiHome, label: "Home" },
    { path: "/gallery", icon: HiPhotograph, label: "Gallery" },
    { path: "/my-designs", icon: HiTemplate, label: "My Designs" },
    { path: "/ai-editor", icon: HiSparkles, label: "AI Editor" },
    { path: "/shirts", icon: FaShirt, label: "Shirts" },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white shadow-lg transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="h-full flex flex-col p-6">
          {/* Logo Only */}
          <div className="mb-6 flex justify-center">
            <img
              src={logo}
              alt="Designer Logo"
              className="h-16 w-auto"
            />
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`
                        flex items-center px-4 py-3 rounded-lg transition-colors
                        ${isActive
                          ? "bg-blue-100 text-blue-600 border-r-2 border-blue-600"
                          : "text-gray-600 hover:bg-gray-100"
                        }
                      `}
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon className="mr-3" size={20} />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Help Section */}
          <div className="pt-4 border-t border-gray-200">
            <button className="w-full flex items-center justify-center text-gray-600 hover:text-gray-800">
              <span className="font-medium">Need Help</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
