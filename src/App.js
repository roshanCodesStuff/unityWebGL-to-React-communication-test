import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 
import LandPage from './land';
import GamePage from './gamePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandPage />} />
        <Route path="/game" element={<GamePage />} />
      </Routes>
    </Router>
  );
}

export default App;