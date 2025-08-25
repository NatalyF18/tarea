import React from "react";
import Navbar from "./Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <section id="inicio" className="p-10">
        <h1 className="text-3xl font-bold">Inicio</h1>
        <p>Contenido de inicio...</p>
      </section>
      <section id="servicios" className="p-10">
        <h1 className="text-3xl font-bold">Servicios</h1>
        <p>Contenido de servicios...</p>
      </section>
      <section id="contacto" className="p-10">
        <h1 className="text-3xl font-bold">Contacto</h1>
        <p>Contenido de contacto...</p>
      </section>
    </div>
  );
}

export default App;
