import logo from "../assets/logo.webp";
const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-800">
        <div className='container mx-auto  flex justify-between p-5 items-center text-white'>
          <a href="#inicio"><img width="75" className="rounded-full" src={logo}></img></a>
          <p href="#inicio"className=" text-white text-xl">Inicio</p>
          <p href="#turnos"className=" text-white text-xl">Turnos</p>
        </div>

        <p className=" text-cyan-800 container mx-auto">
          &copy;Los derechos estan reservados por doggy
        </p>
      </footer>
    </div>
  );
};

export default Footer;
