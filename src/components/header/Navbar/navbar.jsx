
import { Link } from 'react-router-dom';
import {imagenes} from '../../../assets/images/imagenes'
import './navbar.css'
import CartWidget from '../../Cart/cartWidget';


const Navbar = () => {
  return (
    <header className="header">
      <div>
        <Link to="/">
        <img src={imagenes.imgLogo} className="logo" alt='logo-tienda'/>
        </Link></div>
      <nav className="nav">
        <ul>
          <li><Link to="/contacto">Contacto</Link></li>
          <li><Link to="/productos">Mi agenda</Link></li>
          <CartWidget/>
          
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;