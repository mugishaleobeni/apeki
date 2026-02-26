import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Companies from './pages/Companies';
import Internships from './pages/Internships';

function App() {
  return (
    <Router>
      <div className="flex w-full bg-gray-50 min-h-screen font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Topbar />
          <main className="p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/student" element={<Students />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/internship" element={<Internships />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
