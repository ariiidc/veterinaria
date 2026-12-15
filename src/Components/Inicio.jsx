import dibujoVeterinaria from "../assets/dibujoVeterinaria.png";

const Inicio = () => {
  return (
    <div className="miGrid">
      <div className="MiGrid-texto">
        <p id="inicio" className="text-gray-300  text-4xl px-5 pt-6 font-bold ">Trabajamos para ti,</p>
        <p className="text-white font-bold text-4xl px-5 pb-5 text-shadow-md text-shadow-gray-800">
          Para la salud de tu <span className="text-cyan-600">mascota.</span>
        </p>
      </div>

      <img
        alt="imagen veterinario"
        className="miGridImg"
        src={dibujoVeterinaria}
      ></img>
    </div>
  );
};

export default Inicio;
