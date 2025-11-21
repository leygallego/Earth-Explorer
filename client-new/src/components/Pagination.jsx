import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Generar array de números de página (lógica simple para empezar)
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  // Si hay muchas páginas, mostramos un rango (versión simplificada)
  // Para una versión avanzada "Google Style" (1 ... 5 6 7 ... 20) se requiere más lógica.
  // Por ahora usaremos Anterior/Siguiente si son muchas.

  return (
    <div className="flex justify-center items-center space-x-2 mt-10">
      {/* Botón Anterior */}
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Anterior
      </button>

      <span className="text-gray-400">
        Página <span className="font-bold text-white">{currentPage}</span> de {totalPages}
      </span>

      {/* Botón Siguiente */}
      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Siguiente
      </button>
    </div>
  );
};

export default Pagination;