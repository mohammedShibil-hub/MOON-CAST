import './App.css'
import { Routes, Route } from 'react-router'
import { useState, useEffect } from 'react'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage'
import { AboutUs } from './pages/AboutUs'
import { ContactUs } from './pages/ContactUs'
import { Intro } from './components/Intro'
import { ProductPage } from './pages/ProductPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CartProvider } from './context/CartContext'
import { SellerPage } from './pages/SellerPage'
import { SellerDtlsForm } from './pages/SellerDtlsForm'
import { SellerDashboard } from './pages/SellerDashboard'
import { NotFound } from './components/NotFound'
import { OfflinePage } from './components/OfflinePage'
import { LoadingPage } from './components/LoadingPage'
import { AdminDashboard } from './admin/AdminDashboard'

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return() => clearTimeout(timer);
  },[])

  return (
    <>

    {showIntro && <Intro />}
    <CartProvider>

      <OfflinePage />

      <Routes>
        <Route path='*' element={<NotFound />} />
        <Route index element={<HomePage />} />
        <Route path='/checkout' element={<CheckoutPage />} />
        <Route path='/aboutus' element={<AboutUs />} />
        <Route path='/contactus' element={<ContactUs />} />
        <Route path='/products' element={<ProductPage />} />
        <Route path='/product/:id' element={<ProductDetailPage />} />
        <Route path='/startSelling' element={<SellerPage />} />
        <Route path='/seller-details-form' element={<SellerDtlsForm />} />
        <Route path='/seller-dashboard' element={<SellerDashboard />} />
        <Route path='/admin' element={<AdminDashboard />} />
        <Route path='/loading' element={<LoadingPage />} />
        <Route path='/error' element={<NotFound />} />
        <Route path='/offline' element={<OfflinePage />} />

      </Routes>
    </CartProvider>
    </>
  )
}

export default App
