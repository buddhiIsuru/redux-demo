import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import DashboardHome from './pages/Dashboard';
import Customers from './pages/Customers';
import Item from './pages/Item';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="customers" element={<Customers />} />
          <Route path="items" element={<Item />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;