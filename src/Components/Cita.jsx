import { LuTrash2 } from "react-icons/lu";
import cliente from "../assets/cliente.webp"
const Cita = ({ turno, borrarCita }) => {
    return (
        <li className=" overflow-hidden bg-gray-700 text-white rounded-xl m-5">
            <div className="bg-cyan-700 p-5 text-center flex items-center">
                <img src={cliente} width="50" className="rounded-full mr-2">
                </img>
                <p>Dueño: {turno.nombre} {turno.apellido}</p>
              </div>
              <div className="p-5">
                <p>Fecha: {turno.fecha}</p>
                <p>Hora: {turno.hora}</p>
                <p>Sintomas: {turno.sintomas}</p>
              </div>
              <button
                onClick={() => {
                  borrarCita(turno);
                }}
                className=" bg-cyan-700 justify-end  p-3 rounded-xl m-5"
                type="button"
              >
                <LuTrash2 />
              </button>
            </li>
    );
};

export default Cita;