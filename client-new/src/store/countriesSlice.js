import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getCountries = createAsyncThunk(
  'countries/getCountries',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('http://localhost:3001/countries');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Acción para traer detalle de UN país
export const getCountryDetail = createAsyncThunk(
  'countries/getCountryDetail',
  async (id, { rejectWithValue }) => {
    try {
      // Ajusta la URL según cómo quedó tu backend. 
      // Si en tu backend es router.get("/:id", ...) entonces es así:
      const response = await axios.get(`http://localhost:3001/countries/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.error || error.message);
    }
  }
);

// Acción para CREAR una actividad
export const postActivity = createAsyncThunk(
  'activities/postActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post('http://localhost:3001/activities', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.error || error.message);
    }
  }
);

const countriesSlice = createSlice({
  name: 'countries',
  initialState: {
    countries: [],      // Array que se muestra (filtrado)
    allCountries: [],   // Array original (copia de seguridad)
    loading: false,
    error: null,
  },
  reducers: {
    // 🔎 Búsqueda por nombre
    searchCountries: (state, action) => {
      const term = action.payload.toLowerCase();
      if (term === '') {
        state.countries = state.allCountries; // Si borran, restauramos todo
      } else {
        state.countries = state.allCountries.filter(c => 
          c.name.toLowerCase().includes(term)
        );
      }
    },
    // 🌍 Filtro por Continente
    filterByContinent: (state, action) => {
      const continent = action.payload;
      const all = state.allCountries;
      
      if (continent === 'All') {
        state.countries = all;
      } else {
        state.countries = all.filter(c => c.continent === continent);
      }
    },
    // 📶 Ordenamiento
    sortCountries: (state, action) => {
      const order = action.payload; // 'asc', 'desc', 'pop_asc', 'pop_desc'
      
      // Hacemos una copia para no mutar mal el array (aunque toolkit usa immer, es buena práctica)
      const sorted = [...state.countries];

      if (order === 'asc') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
      } else if (order === 'desc') {
        sorted.sort((a, b) => b.name.localeCompare(a.name));
      } else if (order === 'pop_desc') {
        sorted.sort((a, b) => b.population - a.population);
      } else if (order === 'pop_asc') {
        sorted.sort((a, b) => a.population - b.population);
      }
      
      state.countries = sorted;
    },
    // 🧹 Limpiar el detalle al desmontar el componente
    clearDetail: (state) => {
      state.detail = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCountries.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.allCountries = action.payload;
        state.countries = action.payload;
      })
      .addCase(getCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Casos para Detalle
      .addCase(getCountryDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCountryDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.detail = action.payload;
      })
      .addCase(getCountryDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Casos para Crear Actividad
      .addCase(postActivity.fulfilled, (state) => {
        // Podríamos disparar una alerta aquí o simplemente no hacer nada 
        // y dejar que el componente maneje la redirección
        state.error = null;
      })
      .addCase(postActivity.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

// Exportamos las acciones nuevas
export const { searchCountries, filterByContinent, sortCountries, clearDetail } = countriesSlice.actions;

export default countriesSlice.reducer;