import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import NavBar from './components/NavBar';
import ProductList from './components/ProductList';
//1// import Product from './components/Product';
import CartSummary from './components/CartSummary';

function App() {
  //1// const [count, setCount]=useState(0);
  const [cart,setCart] = useState([]);
  return (
     <div className="App">
    {/* //1//  <Product count={count} setCount={setCount} />
    //1//   <CartSummary count={count} />   */}
    <NavBar cartCount={cart.length}/>
    <ProductList cart={cart} setCart={setCart} />
    <CartSummary cart={cart}/>
   </div>
  );
}
export default App;
