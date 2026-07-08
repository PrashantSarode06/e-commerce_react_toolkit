import logo from './logo.svg';
import './App.css';
import MainLayout from './layout/mainLayout';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/home/Home';
import Cart from './pages/cart/cart';

function App() {
  return (
    // <div className="App">
    //   <MainLayout />
    // </div>
    
 <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>

  );
}

export default App;
