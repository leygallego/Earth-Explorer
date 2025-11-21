import React from 'react';
import { Link } from 'react-router-dom';
// Importamos una imagen de fondo (asegúrate de que el nombre coincida con tu archivo en assets)
// Si no tienes imagen aún, comenta esta línea y usa el color de fondo por defecto.
import bgImage from '../assets/bg-digital.jpg'; // O el nombre que tengas

const LandingPage = () => {
  return (
    <div 
      className="h-screen w-full bg-cover bg-center flex flex-col justify-center items-center text-white relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Capa oscura superpuesta para que el texto se lea bien */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenido (Z-index para que esté sobre la capa oscura) */}
      <div className="z-10 text-center px-4">
        <h1 className="text-6xl md:text-8xl font-extrabold mb-4 tracking-tight drop-shadow-lg">
          Descubre el <span className="text-blue-400">Mundo</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200 font-light">
          Explora países, conoce sus culturas y planifica tus actividades turísticas en una sola plataforma.
        </p>

        <Link to="/home">
          <button className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:shadow-[0_0_40px_rgba(37,99,235,0.7)] transform hover:-translate-y-1">
            <span className="text-lg">Ingresar Ahora</span>
            {/* Flechita animada */}
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;