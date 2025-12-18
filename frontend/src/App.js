import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import RegistrationList from './pages/RegistrationList';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <RegistrationList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
