import React from "react";
import { NavLink } from "react-router-dom";
import Menu from "./Menu";
import Info from "../Data/Info";

const Header = () => {
  const { dashboard } = Info;

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold  text-green-600 tracking-tight">
          Naija Fintech
        </h1>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center space-x-3">
          {dashboard.map((item) => (
            <NavLink
              key={item.id}
              to={item.link}
              end={item.link === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-green-600 text-white shadow"
                    : "border border-green-600 text-green-600 hover:bg-green-50"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile nav */}
        <div className="lg:hidden">
          <Menu />
        </div>
      </div>
    </header>
  );
};

export default Header;
