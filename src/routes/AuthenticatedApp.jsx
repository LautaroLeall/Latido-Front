import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import { ConfirmProvider } from '../components/ui/ConfirmDialog';
import AppRoutes from './AppRoutes';

export default function AuthenticatedApp() {
  return (
    <AuthProvider>
      <ConfirmProvider>
        <AppRoutes />
      </ConfirmProvider>
    </AuthProvider>
  );
}
