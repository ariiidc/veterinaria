import Cita from "./Cita";

const Citas = ({turnos, borrarCita}) => {
    return (
        <ul className="justify-center md:justify-items-stretch items-center container mx-auto sm:grid sm:grid-cols-1 lg:grid-cols-4 lg:grid md:grid md:grid-cols-2" >
           {turnos.map((turno) => <Cita borrarCita={borrarCita} key={`${turno.fecha}-${turno.hora}`} turno={turno} />)}
        </ul>
    );
};

export default Citas;