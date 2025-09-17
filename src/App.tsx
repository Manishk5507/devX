import React from 'react';
import { AppRoutes } from './routes';
import MainLayout from './layouts/MainLayout';

const App: React.FC = () => {
  return (
    <MainLayout>
      <AppRoutes />
    </MainLayout>
  );
};

export default App;
