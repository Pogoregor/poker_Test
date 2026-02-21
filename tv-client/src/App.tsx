import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TVScreen from './pages/TVScreen';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TVScreen />} />
        <Route path="/tournament/:id" element={<TVScreen />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/admin/tournament/:id" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
