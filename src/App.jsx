import Navbar from './components/header/Navbar/navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SubNav from './components/header/categorias/subNav';
import HomePage from './pages/Home';
import { CartProvider } from "./context/cartContext";
import ServicesListContainer from './components/ServicesCard/servicesListContainer';
import ProductListContainer from './components/ProductCard/productListContainer';
import Footer from './components/Footer/footer';
import Cart from './components/Cart/cart';
import ServiceDetail from './components/ServicesCard/serviceDetail';
import Booking from './components/booking';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <CartProvider>
      <Navbar/>
      <SubNav/>
      <Routes>
       <Route path="/" element={<HomePage />} />
      <Route path="/item/:id" element={<ServiceDetail />} />
       <Route path="/categoria/:categoryId" element={<ServicesListContainer />} />
       <Route path="/productos" element={<ProductListContainer />} />
       <Route path="/cart" element={<Cart/>}/>
       <Route path="/booking/:id" element={<Booking />} />
      </Routes>
      <Footer/>
      </CartProvider>
    </div>
    </BrowserRouter>
    
  );
}

export default App;
