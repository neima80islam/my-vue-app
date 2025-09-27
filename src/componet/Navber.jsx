import React from "react";
import Contener from "./Contener";

const Navbar = () => {
  return (
    <div className=" bg-[#E9E9E9] shadow-md border-b-[0.5px] border-gray-300">
      <Contener>
        <nav className="px-8 py-4 flex justify-between items-center">
          <h1 className="md:text-xl text-sm font-bold text-black">CS — Ticket System</h1>
          <div className="md:flex hidden items-center gap-6">
            <a href="#" className="text-gray-600">
              Home
            </a>
            <a href="#" className="text-gray-600">
            FAQ
            </a>
            <a href="#" className="text-gray-600">
            Changelog
            </a>

            <a href="#" className="text-gray-600">
            Blog
            </a>
            <a href="#" className="text-gray-600">
            Download
            </a>
            <a href="#" className="text-gray-600">
            Contact
            </a>
            <button className=" text-white px-4 py-2 rounded-lg hover:cursor-pointer bg-linear-to-r from-blue-600 to-purple-600 ">
              + New Ticket
            </button>
          </div>
          <div className="block md:hidden"></div>
        </nav>
      </Contener>
    </div>
  );
};

export default Navbar;
