import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ country }) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-2 group cursor-pointer border border-gray-700">
      {/* Bandera con efecto zoom al hover */}
      <div className="h-40 overflow-hidden">
        <img 
          src={country.flag} 
          alt={country.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold mb-1 truncate">{country.name}</h3>
        <p className="text-gray-400 text-sm mb-4">{country.continent}</p>
        
        <Link to={`/detail/${country.id}`}>
          <span className="text-blue-400 text-sm font-semibold hover:text-blue-300">
            Ver más &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Card;