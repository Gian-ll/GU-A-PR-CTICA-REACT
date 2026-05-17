import Titulo from './components/Titulo.tsx';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Inicio from './pages/Inicio.tsx';
import Contacto from './pages/Contacto.tsx';
import AcercaDe from './pages/AcercaDe.tsx'; 


function App() {
    return (
    <BrowserRouter>
        <nav>
            <Titulo texto="Bienvenido a React + TypeScript" />
            <Link to="/">Inicio</Link>  | <Link to="/contacto">Contacto</Link>  | <Link to="/acerca-de">Acerca de</Link>
        </nav>
        <Routes>
            <Route path="/" element={<Inicio />} />  |
            <Route path="/contacto" element={<Contacto />} />  |
            <Route path="/acerca-de" element={<AcercaDe />} /> 
        </Routes>
    </BrowserRouter>
 );
}

export default App;