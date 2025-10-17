import { Link } from 'react-router-dom';
import './subNav.css';
import { useState } from 'react';
import ServicesListContainer from '../../ServicesCard/servicesListContainer';

const categorias = ['Uñas', 'Mirada', 'Alisados', 'Cosmetologia'];

const SubNav = () => {
  return (
    <nav className="subnav-servicios">
      <ul className="subnav-list">
        {categorias.map((categoria, index) => (
          <li key={index} className="subnav-item">
            <Link
              to={`/categoria/${categoria.toLowerCase()}`}
              className="subnav-link"
            >
              {categoria}
            </Link>
          </li>

        ))}
        <li className="subnav-item">
          <Link to={`/productos`} className="subnav-link">
            Productos
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default SubNav;