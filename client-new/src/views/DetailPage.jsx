import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { getCountryDetail, clearDetail } from '../store/countriesSlice';

const DetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  // Traemos todo el estado para depurar
  const { detail, loading, error } = useSelector((state) => state.countries);

  useEffect(() => {
    dispatch(getCountryDetail(id));
    return () => {
      dispatch(clearDetail());
    };
  }, [dispatch, id]);

  // --- ZONA DE DEBUG ---
  console.log("Estado Loading:", loading);
  console.log("Estado Error:", error);
  console.log("Datos del País (Detail):", detail);
  // ---------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center text-white gap-4">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
        <p>Cargando información de {id}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center text-white">
        <h2 className="text-3xl text-red-500 mb-4">Error al cargar 😢</h2>
        <p className="bg-gray-800 p-4 rounded border border-red-500/50">{error}</p>
        <Link to="/home" className="mt-6 px-6 py-2 bg-blue-600 rounded hover:bg-blue-500 transition">
          Volver al Home
        </Link>
      </div>
    );
  }

  // Si no hay loading ni error, pero tampoco hay ID, mostramos un aviso en vez de pantalla blanca
  if (!detail || !detail.id) {
    return (
      <div className="min-h-screen bg-gray-900 flex justify-center items-center text-white">
        <p>No se encontraron datos para este país.</p>
        <Link to="/home" className="ml-4 text-blue-400 underline">Volver</Link>
      </div>
    );
  }

  // FIX: Sequelize puede devolver "Activities" o "activities". Normalizamos aquí.
  // Intentamos leer activities con minúscula O Activities con mayúscula O un array vacío.
  const countryActivities = detail.activities || detail.Activities || [];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-10 flex justify-center items-center relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center items-center bg-gray-800/30">
          <img 
            src={detail.flag} 
            alt={`Bandera de ${detail.name}`} 
            className="w-full max-w-md rounded-lg shadow-lg"
          />
          <h1 className="text-4xl md:text-6xl font-bold mt-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            {detail.name}
          </h1>
          <h2 className="text-xl text-gray-400 mt-2 tracking-widest">{detail.id}</h2>
        </div>

        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <InfoItem label="Continente" value={detail.continent} icon="🌍" />
              <InfoItem label="Capital" value={detail.capital} icon="🏛️" />
              <InfoItem label="Subregión" value={detail.subregion} icon="🗺️" />
              <InfoItem label="Población" value={detail.population?.toLocaleString()} icon="👥" />
              <InfoItem label="Área" value={detail.area ? `${detail.area.toLocaleString()} km²` : 'N/A'} icon="📐" />
            </div>

            <div className="mt-8 pt-8 border-t border-gray-700">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                🏃 Actividades Turísticas
              </h3>
              
              {/* Usamos la variable normalizada countryActivities */}
              {countryActivities.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {countryActivities.map((act, index) => (
                    <div key={act.id || index} className="bg-blue-600/20 border border-blue-500/50 text-blue-200 px-4 py-2 rounded-full text-sm">
                      {act.name} ({act.season})
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No hay actividades registradas.</p>
              )}
            </div>
          </div>

          <div className="mt-10 flex justify-end">
             <Link to="/home">
               <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all flex items-center gap-2">
                 ⬅ Volver
               </button>
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ label, value, icon }) => (
  <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50">
    <p className="text-gray-400 text-xs uppercase font-bold mb-1 flex items-center gap-2">
      <span>{icon}</span> {label}
    </p>
    <p className="text-lg font-medium text-gray-100">{value || 'N/A'}</p>
  </div>
);

export default DetailPage;