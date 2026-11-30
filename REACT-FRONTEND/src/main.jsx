import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { WishlistProvider } from './context/WishlistContext.jsx'
import './index.css'
import App from './App.jsx'



if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/serviceWorker.js")
            .then(() => {
                console.log("Moon Cast Offline Cache Ready!");
            })
            .catch((error) => {
                console.error("Service Worker Error:", error);
            });
    });
}


createRoot(document.getElementById('root')).render(
  <WishlistProvider>
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  </WishlistProvider>
)
