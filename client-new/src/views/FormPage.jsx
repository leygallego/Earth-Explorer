import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCountries, postActivity } from '../store/countriesSlice';
import { Link, useNavigate } from 'react-router-dom';

const FormPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Traemos todos los países para el selector
  const { allCountries } = useSelector((state) => state.countries);

  // Estado del formulario
  const [input, setInput] = useState({
    name: '',
    difficulty: 1,
    duration: '',
    season: '',
    countries: [] // Aquí guardaremos los IDs (ej: ['COL', 'ARG'])
  });

  // Estado para errores y búsqueda local
  const [errors, setErrors] = useState({});
  const [countrySearch, setCountrySearch] = useState('');

  useEffect(() => {
    if (allCountries.length === 0) {
      dispatch(getCountries());
    }
  }, [dispatch, allCountries.length]);

  // --- Validaciones ---
  const validate = (form) => {
    let tempErrors = {};
    if (!form.name) tempErrors.name = "El nombre es obligatorio";
    if (!form.duration) tempErrors.duration = "La duración es obligatoria";
    if (!form.season) tempErrors.season = "Debes seleccionar una estación";
    if (form.countries.length === 0) tempErrors.countries = "Selecciona al menos un país";
    return tempErrors;
  };

  // --- Handlers ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newInput = { ...input, [name]: value };
    setInput(newInput);
    setErrors(validate(newInput));
  };

  // Handler especial para seleccionar países
  const handleSelectCountry = (countryId) => {
    if (!input.countries.includes(countryId)) {
      const newInput = { ...input, countries: [...input.countries, countryId] };
      setInput(newInput);
      setErrors(validate(newInput));
    }
    setCountrySearch(''); // Limpiamos el buscador después de elegir
  };

  // Handler para remover un país seleccionado
  const handleRemoveCountry = (countryId) => {
    const newInput = {
      ...input,
      countries: input.countries.filter(id => id !== countryId)
    };
    setInput(newInput);
    setErrors(validate(newInput));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(input);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // Enviamos al Backend
      dispatch(postActivity(input)).then((res) => {
        if (res.meta.requestStatus === 'fulfilled') {
          alert("¡Actividad creada con éxito! 🚀");
          navigate('/home'); // Redirigir al home
        } else {
          alert("Error al crear: " + res.payload);
        }
      });
    } else {
      alert("Por favor corrige los errores antes de enviar.");
    }
  };

  // Filtrado local para el buscador de países
  const filteredCountries = allCountries.filter(c => 
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  ).slice(0, 5); // Solo mostramos 5 sugerencias

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center p-4 relative overflow-hidden">
       
       {/* Fondo decorativo */}
       <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
       <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

       <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 p-8 rounded-2xl shadow-2xl w-full max-w-2xl relative z-10">
         <h2 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
           Nueva Actividad Turística
         </h2>

         <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Nombre de la Actividad</label>
              <input 
                type="text" name="name" value={input.name} onChange={handleChange}
                placeholder="Ej: Surf, Trekking, Cata de vinos..."
                className={`w-full bg-gray-900 border ${errors.name ? 'border-red-500' : 'border-gray-600'} rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Dificultad y Duración */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium text-gray-400 mb-1">Dificultad: {input.difficulty}/5</label>
                 <input 
                   type="range" name="difficulty" min="1" max="5" value={input.difficulty} onChange={handleChange}
                   className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                 />
                 <div className="flex justify-between text-xs text-gray-500 px-1">
                   <span>Fácil</span><span>Extremo</span>
                 </div>
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-400 mb-1">Duración</label>
                 <input 
                   type="text" name="duration" value={input.duration} onChange={handleChange}
                   placeholder="Ej: 2 horas, 1 día..."
                   className={`w-full bg-gray-900 border ${errors.duration ? 'border-red-500' : 'border-gray-600'} rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition`}
                 />
                 {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
               </div>
            </div>

            {/* Estación */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Temporada Ideal</label>
              <div className="flex gap-4 flex-wrap">
                {['Verano', 'Otoño', 'Invierno', 'Primavera'].map(season => (
                  <label key={season} className={`cursor-pointer px-4 py-2 rounded-full border transition-all ${input.season === season ? 'bg-blue-600 border-blue-600 text-white' : 'bg-gray-900 border-gray-600 text-gray-400 hover:border-blue-400'}`}>
                    <input type="radio" name="season" value={season} onChange={handleChange} className="hidden" />
                    {season}
                  </label>
                ))}
              </div>
              {errors.season && <p className="text-red-500 text-xs mt-1">{errors.season}</p>}
            </div>

            {/* Selector de Países (La joya de la corona) */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Países donde se realiza</label>
              
              {/* Buscador interno */}
              <input 
                type="text" 
                placeholder="Buscar y seleccionar país..." 
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 mb-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* Lista de sugerencias (Solo aparece si escribes) */}
              {countrySearch && (
                <div className="bg-gray-800 border border-gray-600 rounded-lg max-h-40 overflow-y-auto absolute w-full max-w-xl z-20 shadow-xl">
                  {filteredCountries.map(c => (
                    <div 
                      key={c.id} 
                      onClick={() => handleSelectCountry(c.id)}
                      className="p-2 hover:bg-blue-600 cursor-pointer flex items-center gap-2 transition"
                    >
                      <img src={c.flag} alt={c.name} className="w-6 h-4 object-cover" />
                      <span>{c.name}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Países seleccionados (Chips) */}
              <div className="flex flex-wrap gap-2 mt-2">
                 {input.countries.map(id => {
                    const country = allCountries.find(c => c.id === id);
                    return (
                      <div key={id} className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-blue-700">
                         <img src={country?.flag} alt="" className="w-4 h-3 object-cover" />
                         {country?.name}
                         <button type="button" onClick={() => handleRemoveCountry(id)} className="text-blue-400 hover:text-white font-bold">×</button>
                      </div>
                    );
                 })}
              </div>
              {errors.countries && <p className="text-red-500 text-xs mt-1">{errors.countries}</p>}
            </div>

            {/* Botones de Acción */}
            <div className="flex justify-between pt-6">
               <Link to="/home">
                 <button type="button" className="px-6 py-3 text-gray-400 hover:text-white transition">Cancelar</button>
               </Link>
               <button 
                 type="submit" 
                 className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg font-bold shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                 disabled={Object.keys(errors).length > 0 || !input.name}
               >
                 Crear Actividad
               </button>
            </div>

         </form>
       </div>
    </div>
  );
};

export default FormPage;