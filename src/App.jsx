import { PublicLayout, HomePage, LoginPage, ProductsPage, FeaturePage, OffersPage, ProductDetailPage } from '../src/public/pages'
import './App.css'

function App() {

  return (
    <>
      <p className='h1'>RUTAS APP</p>
      <hr />
      <Routes>
        {/* === ZONA PÚBLICA === */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />

          {/* Rutas Anidadas bajo /productos */}
          <Route path='productos' element={<ProductsPage />}>
            <Route index element={<FeaturePage />} />
            <Route path='destacados' element={<FeaturePage />} />
            <Route path='ofertas' element={<OffersPage />} />
            <Route path=":id" element={<ProductDetailPage />} />
          </Route>

        </Route>


        {/* === ZONA PRIVADA === */}


      </Routes>
    </>
  )
}

export default App
