import { NotificationProvider } from '@components/atoms/Notification/NotificationProvider.tsx';
import FormComponent from '@components/organisms/FormDialogue/FormComponent.tsx';
import { FormModalProvider } from '@components/organisms/FormDialogue/FormProvider.tsx';
import { AuthProvider } from 'auth/AuthContext.tsx';
import 'leaflet/dist/leaflet.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router';

import App from './App.tsx';
import './styles/globals.scss';
import ScrollToTop from './utils/ScrollToTop.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AuthProvider>
          <FormModalProvider>
            <NotificationProvider>
              <FormComponent />
              <App />
              <ScrollToTop />
            </NotificationProvider>
          </FormModalProvider>
        </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
