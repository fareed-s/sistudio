import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import MyDesigns from './pages/MyDesigns';
import AiEditor from './pages/AiEditor';
import Shirts from './pages/Shirts';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex w-[100vw] h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/my-designs" element={<MyDesigns />} />
            <Route path="/ai-editor" element={<AiEditor />} />
            <Route path="/shirts" element={<Shirts />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;