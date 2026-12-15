import logo from '../assets/logo.webp'
const Header = () => {
    return (
        <div className='bg-gray-800'>
          <nav className='container mx-auto  flex justify-between px-5 items-center text-white'>
            <a href="#inicio" ><img width="75" className=" rounded-full my-4 "src={logo}></img></a>
            <a href="#inicio" className='text-xl rounded-xl px-4 py-2 transition delay-150 duration-100 [&:hover]:bg-cyan-950 '>Inicio</a>
            <a  href="#turnos"className='text-xl rounded-xl px-4 py-2 transition delay-150 duration-100 [&:hover]:bg-cyan-950 '>Turnos</a>
          </nav>  
        </div>
    );
};

export default Header;