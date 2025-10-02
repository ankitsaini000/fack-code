'use client';

import React from 'react';
import { ToastContainer } from 'react-toastify';
import { AuthProvider } from '../context/AuthContext';
import { NotificationProvider } from '../context/NotificationContext';
import { FirebaseProvider } from '../context/FirebaseContext';
import { ModalProvider } from '../context/ModalContext';
import 'react-toastify/dist/ReactToastify.css';

export default function ClientProviders({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseProvider>
      <AuthProvider>
        <NotificationProvider>
          <ModalProvider>
            {children}
            <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
          </ModalProvider>
        </NotificationProvider>
      </AuthProvider>
    </FirebaseProvider>
  );
} 