import { Routes, Route, Navigate } from 'react-router'
import { NavBar } from './common/components/NavBar.jsx'
import { PrivateLayout } from './private/admin/layouts/PrivateLayout.jsx'

import { PublicLayout } from './public/layouts/PublicLayout.jsx'
import { HomePage } from './public/pages/HomePage.jsx'
import { LoginPage } from './auth/pages/LoginPage.jsx'
import { ProductsPage } from './public/pages/ProductsPage.jsx'
import { FeaturePage } from './public/pages/FeaturePage.jsx'
import { OfferDetailPage } from './public/pages/OfferDetailPage.jsx'
import { ProductDetailPage } from './public/pages/ProductDetailPage.jsx'

import { DashboardPage } from './private/admin/pages/DashboardPage.jsx'
import { ProfilePage } from './private/admin/pages/ProfilePage.jsx'
import { SettingsPage } from './private/admin/pages/SettingsPage.jsx'



import './App.css'


export const App = () => {

  return (
  
    <>
      <p>RUTAS APP</p>
      <hr />
      <NavBar/>

      <Routes>
        {/* === ZONA PÚBLICA === */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="index" element={<Navigate to="/" replace />} />
          <Route path="login" element={<LoginPage />} />
          

          {/* Rutas Anidadas bajo /productos */}
          <Route path='productos' element={<ProductsPage />}>
            <Route index element={<FeaturePage />} />
            <Route path='destacados' element={<FeaturePage />} />
            <Route path='ofertas' element={<OfferDetailPage />} />
            <Route path=":id" element={<ProductDetailPage />} />
          </Route>
        </Route>
        
       

          {/* === ZONA PRIVADA === */}
          <Route element={<PrivateLayout />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="perfil" element={<ProfilePage />} />
            <Route path="ajustes" element={<SettingsPage />} />
          </Route>
        
          {/* === RUTA COMODÍN: redirige automaticamente a al page que elijamos si la URL no existe, en caso de que no coincida niguna ruta, así evitamos error 404  como ej.: enviar a Home ('/')=== */}
          <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>    

    </>
  )
}

export default App
