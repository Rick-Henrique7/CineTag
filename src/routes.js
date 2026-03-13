import Inicio from 'pages/Inicio';
import Favoritos from 'pages/Favoritos';
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Container from 'components/Container';
import FavoritosProvider from 'contextos/Favoritos';

function AppRoutes() {
    return (
        <BrowserRouter>

        <FavoritosProvider>
                <Routes>
                    <Route path="/" element={<Inicio />} /> 
                    <Route path="/Favoritos" element={<Favoritos />} />
                </Routes>
        </FavoritosProvider>
        </BrowserRouter>
    )
}

export default AppRoutes;