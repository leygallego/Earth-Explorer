import { Routes, Route } from 'react-router-dom';
import LandingPage from './views/LandingPage';
import HomePage from './views/HomePage';
import DetailPage from './views/DetailPage';
import FormPage from './views/FormPage';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/detail/:id" element={<DetailPage />} /> 
        <Route path="/crear" element={<FormPage />} />
      </Routes>
    </div>
  );
}

export default App;