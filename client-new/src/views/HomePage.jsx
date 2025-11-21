import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCountries, filterByContinent, sortCountries } from '../store/countriesSlice';
import Card from '../components/Card';
import NavBar from '../components/NavBar';
import Pagination from '../components/Pagination';

const HomePage = () => {
  const dispatch = useDispatch();
  const { countries, loading } = useSelector((state) => state.countries);

  // --- Estado Local para Paginación ---
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // Mostramos 10 por página

  // Cálculo de índices
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  
  // IMPORTANTE: currentCountries son los que se ven EN ESTA PÁGINA
  const currentCountries = countries.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(countries.length / itemsPerPage);

  // Función para cambiar página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // --- Carga Inicial ---
  useEffect(() => {
    if (countries.length === 0) {
      dispatch(getCountries());
    }
  }, [dispatch, countries.length]);

  // Resetear a página 1 si cambian los filtros (ej: busco algo y hay 2 resultados)
  useEffect(() => {
    setCurrentPage(1);
  }, [countries]);


  // --- Handlers para Filtros (Podrías moverlos a un componente FilterBar) ---
  const handleSort = (e) => {
    dispatch(sortCountries(e.target.value));
  };
  
  const handleFilterContinent = (e) => {
    dispatch(filterByContinent(e.target.value));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-10">
      <NavBar />

      {/* Barra de Filtros y Ordenamiento */}
      <div className="max-w-7xl mx-auto p-4 mt-4 flex flex-wrap gap-4 justify-end bg-gray-800/50 rounded-lg mx-4 lg:mx-auto">
        
        <select onChange={handleSort} className="bg-gray-700 text-white p-2 rounded border border-gray-600 focus:border-blue-500 outline-none">
          <option value="asc">A-Z</option>
          <option value="desc">Z-A</option>
          <option value="pop_desc">Mayor Población</option>
          <option value="pop_asc">Menor Población</option>
        </select>

        <select onChange={handleFilterContinent} className="bg-gray-700 text-white p-2 rounded border border-gray-600 focus:border-blue-500 outline-none">
          <option value="All">Todos los Continentes</option>
          <option value="Africa">África</option>
          <option value="Americas">Américas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europa</option>
          <option value="Oceania">Oceanía</option>
          <option value="Antarctic">Antártida</option>
        </select>
      </div>

      {/* Contenido Principal */}
      <main className="p-8 max-w-7xl mx-auto">
        {loading ? (
           <div className="flex justify-center mt-20">
             <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
           </div>
        ) : (
          <>
            {/* Grid de Países (Muestra solo los de la página actual) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 min-h-[400px]">
               {currentCountries.map(country => (
                 <Card key={country.id} country={country} />
               ))}
            </div>

            {/* Componente de Paginación */}
            {countries.length > 0 ? (
              <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={paginate} 
              />
            ) : (
              <div className="text-center text-2xl mt-10 text-gray-400">
                No se encontraron países 😢
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;