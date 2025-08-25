import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <nav className="bg-marca text-white p-4 flex justify-between items-center relative">
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-wide">Mi App</h1>

      {/* Links en pantallas grandes */}
      <div className="hidden md:flex gap-x-8 text-lg">
        <a href="#inicio" className="hover:text-gray-200 hover:underline">
          Inicio
        </a>
        <a href="#servicios" className="hover:text-gray-200 hover:underline">
          Servicios
        </a>
        <a href="#contacto" className="hover:text-gray-200 hover:underline">
          Contacto
        </a>
      </div>

      {/* Botón móvil */}
      <button
        onClick={toggleMenu}
        className="md:hidden text-3xl focus:outline-none"
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Menú móvil animado */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -200, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute top-16 left-0 w-full bg-marca shadow-lg md:hidden"
          >
            <ul className="flex flex-col items-center gap-y-6 py-6 text-lg">
              <li>
                <a
                  href="#inicio"
                  className="hover:underline hover:text-gray-200"
                  onClick={toggleMenu}
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="hover:underline hover:text-gray-200"
                  onClick={toggleMenu}
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:underline hover:text-gray-200"
                  onClick={toggleMenu}
                >
                  Contacto
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
