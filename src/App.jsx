import "./App.css";
import { useState } from "react";
import Inicio from "./Components/Inicio";
import Footer from "./Components/Footer";
import Forms from "./Components/Forms";
import Header from "./Components/Header";
import Citas from "./Components/Citas";

function App() {
  const guardado = localStorage.getItem("turnos");

  const [turnos, setTurnos] = useState(
    guardado === null ? [] : JSON.parse(guardado),
  );
  const borrarCita = (nombreTurno) => {
    const turnosFiltrados = turnos.filter((item) => item !== nombreTurno);
    setTurnos(turnosFiltrados);
  };
  function hacerTurno(turno) {
    const nuevosTurnos = [...turnos, turno];
    const existe = turnos.some((turnos) => {
      return turnos.fecha === turno.fecha && turnos.hora == turno.hora;
    });
    if (existe) {
      alert("Lo siento ese turno ya esta ocupado");
    } else {
      setTurnos(nuevosTurnos);
      localStorage.setItem("turnos", JSON.stringify(nuevosTurnos));
      alert("tus turno ha sido reservado");
    }
  }
  return (
    <>
      <div className="">
        <Header></Header>
        <main className="bg-gray-900">
          <section className="w-full flex flex-col md:container mx-auto md:grid grid-cols-2">
            <Inicio></Inicio>
            <Forms hacerTurno={hacerTurno}></Forms>
          </section>
          <section>
            <h2  id="turnos"className="text-center text-white font-bold text-xl my-5">Turnos</h2>
            <Citas turnos={turnos} borrarCita={borrarCita}></Citas>
          </section>
        </main>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
