import React from 'react';
import { useDispatch } from 'react-redux';
import { searchCountries } from '../store/countriesSlice';
import { Link } from 'react-router-dom';

const NavBar = () => {
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    dispatch(searchCountries(e.target.value));
  };

  return (
    <nav className="p-4 border-b border-gray-800 bg-gray-900/95 sticky top-0 z-50 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo / Título */}
        <Link to="/">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 cursor-pointer hover:opacity-80 transition-opacity">
            PI Countries
            </h2>
        </Link>

        {/* Barra de Búsqueda */}
        <div className="relative w-full md:w-1/3">
          <input 
            type="text" 
            placeholder="Buscar país..." 
            onChange={handleSearch}
            className="w-full bg-gray-800 text-white p-3 pl-10 rounded-full border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
          />
          {/* Icono de lupa (SVG simple) */}
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Botón de Crear Actividad (Placeholder para el futuro) */}
        <Link to="/crear">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors text-sm">
            + Crear Actividad
            </button>
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;