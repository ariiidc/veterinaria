import React from "react";
import logo from "../assets/logo.webp";
const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-800">
        <div className='container mx-auto  flex justify-between p-5 items-center text-white'>
          <img width="75" className="rounded-full" src={logo}></img>
          <p className=" text-white text-xl">Inicio</p>
          <p className=" text-white text-xl">Galeria</p>
        </div>

        <p className=" text-cyan-800 container mx-auto">
          &copy;Los derechos estan reservados por doggy
        </p>
      </footer>
    </div>
  );
};

export default Footer;
