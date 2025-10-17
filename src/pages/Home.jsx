import { CartProvider } from "../context/cartContext";

import ProductListContainer from "../components/ProductCard/productListContainer";
import ServicesListContainer from "../components/ServicesCard/servicesListContainer";


export default function HomePage() {
    return (
        <div>
    
            <ServicesListContainer />
            <ProductListContainer />
            
        </div>
    );
}