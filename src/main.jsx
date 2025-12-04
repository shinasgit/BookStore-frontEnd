import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './contextShareAPI/ContextShare.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <GoogleOAuthProvider clientId="769130871697-5t91ho9e4c3renpkcarp0iovek5l7hst.apps.googleusercontent.com">
    <ContextShare>
    <App/>
    </ContextShare>
    </GoogleOAuthProvider>
   
   </BrowserRouter>
  </StrictMode>
)
