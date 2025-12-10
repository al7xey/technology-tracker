import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RoadmapProvider } from './context/RoadmapContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import { NotificationContainer } from './components/Notification';
import './App.css';

function App() {
  return (
    <RoadmapProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/item/:id" element={<DetailPage />} />
            </Routes>
          </main>
          <NotificationContainer />
        </div>
      </Router>
    </RoadmapProvider>
  );
}

export default App;

