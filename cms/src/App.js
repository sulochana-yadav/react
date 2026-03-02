import './App.css';
import Link from './Link';
import { CartProvider } from './CartContext';

function App() {
  return (
    <CartProvider>
      <Link />
    </CartProvider>
  );
}

export default App;