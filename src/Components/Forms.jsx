import { useForm } from "react-hook-form";
const Forms = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, "0");
  const dia = String(ahora.getDate()).padStart(2, "0");
  const hoy = `${anio}-${mes}-${dia}`;
  const hora = String(ahora.getHours()).padStart(2, "0");
  const minuto = String(ahora.getMinutes()).padStart(2, "0");
  const tiempo = `${hora}:${minuto}`;
  const fechaElegida = watch("fecha");
  const guardado = localStorage.getItem("turnos");
  const turnos = guardado === null ? [] : JSON.parse(guardado);
  function hacerTurno(datos) {
    const existe = turnos.some((turno) => {
      return turno.fecha === datos.fecha && turno.hora == datos.hora;
    });
    if (existe) {
      alert("Lo siento ese turno ya esta ocupado");
    } else {
      turnos.push(datos);
      localStorage.setItem("turnos", JSON.stringify(turnos));
      alert("tus turno ha sido reservado");
    }
  }
  return (
    <div className="text-white flex min-h-screen flex-col p-5 justify-center">
      <form
        className="gap-4  bg-gray-800 rounded-2xl p-5 text-l justify-center items-center"
        onSubmit={handleSubmit(
          (datos) => hacerTurno(datos),
          (errores) => {
            if (
              Object.values(errores).some((error) => error.type === "required")
            ) {
              alert("Completar todos los campos");
            }
          },
        )}
      >
        <h2 className="text-center text-cyan-700 pb-5 text-2xl font-bold">
          Pide tu turno
        </h2>
        <div className="flex flex-col md:grid grid-cols-2">
          <div className="flex flex-col">
            <label className="px-4" htmlFor="nombre">
              Ingresa tu nombre
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              placeholder="Tu nombre"
              id="nombre"
              name="nombre"
              type="text"
              {...register("nombre", {
                required: "Nombre es obligatorio",
                minLength: { value: 2, message: "El minimo es 2 caracteres" },
                maxLength: { value: 15, message: "El maximo es 15 caracteres" },
              })}
            ></input>
            {errors.nombre && <p>{errors.nombre.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="apellido">
              Ingresa tu apellido
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              placeholder="Tu apellido"
              id="apellido"
              name="apellido"
              type="text"
              {...register("apellido", {
                required: "Apellido es obligatorio",
                minLength: { value: 2, message: "El minimo es 2 caracteres" },
                maxLength: { value: 15, message: "El maximo es 15 caracteres" },
              })}
            ></input>
            {errors.apellido && <p>{errors.apellido.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="email">
              Ingresa tu email
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              placeholder="Ej: ejemplo@gmail.com"
              id="email"
              name="email"
              type="email"
              {...register("email", {
                required: "Email es obligatorio",
                minLength: { value: 6, message: "El minimo es 6 caracteres" },
                maxLength: { value: 30, message: "El maximo es 30 caracteres" },
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
              })}
            ></input>
            {errors.email && <p>{errors.email.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="fecha">
              Ingresa una fecha
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950 "
              placeholder="Ej: 35123456"
              id="fecha"
              name="fecha"
              type="date"
              min={hoy}
              {...register("fecha", {
                required: "Elegí una fecha",
                validate: (fecha) =>
                  fecha >= hoy || "No podés elegir una fecha pasada",
              })}
            ></input>
            {errors.fecha && <p>{errors.fecha.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="hora">
              Ingresa una Hora
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950 "
              placeholder="Ej: 35123456"
              id="hora"
              name="hora"
              type="time"
              min={fechaElegida === hoy ? tiempo : undefined}
              {...register("hora", {
                required: "Elegí una hora",
                validate: (horaElegida) =>
                  fechaElegida !== hoy ||
                  horaElegida >= tiempo ||
                  "No podés elegir una hora pasada",
              })}
            ></input>
            {errors.hora && <p>{errors.hora.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="sintomas">
              Ingresa los sintomas
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              placeholder="Ej: Fiebre"
              id="sintomas"
              name="sintomas"
              type="text"
              {...register("sintomas", {
                minLength: { value: 2, message: "El minimo es 2 caracteres" },
                maxLength: { value: 50, message: "El maximo es 50 caracteres" },
              })}
            ></input>
            {errors.sintomas && <p>{errors.sintomas.message}</p>}
          </div>
        </div>

        <div className="mx-4 mt-4">
          <button
            className=" w-full bg-cyan-900 rounded-xl p-4 transition-colors duration-300 hover:bg-cyan-950"
            type="submit"
          >
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
};

export default Forms;
