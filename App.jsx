import React, { useState } from 'react';
import Layout from './components/Layout.jsx';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import './App.css';

import Dashboard from './components/Dashboard.jsx';

import POS from './components/POS.jsx';

import Inventory from './components/Inventory.jsx';

import Finance from './components/Finance.jsx';

import HRM from './components/HRM.jsx';

import CMS from './components/CMS.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('erp');

  const handlePageChange = (pageId) => {
    setCurrentPage(pageId);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'erp':
        return <WelcomeScreen onNavigate={handlePageChange} />;
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POS />;
      case 'inventory':
        return <Inventory />;
      case 'finance':
        return <Finance />;
      case 'hrm':
        return <HRM />;
      case 'cms':
        return <CMS />;
      default:
        return <WelcomeScreen onNavigate={handlePageChange} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={handlePageChange}>
      {renderPage()}
    </Layout>
  );
}

export default App;
