import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Passes from './pages/Passes';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background-dark text-white selection:bg-red-600/30">
        <Routes>
          <Route path="/" element={<Passes />} />
          <Route path="/passes" element={<Passes />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
