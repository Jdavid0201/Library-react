import Nav from './components/Nav';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route  } from 'react-router-dom';
import Home from './pages/Home';
import Book from './components/ui/Book';

function App() {
  return (
    <Router>
      <div className="App">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Book books={books} />} />
          <Route path="/books/:id" element={<BookDetail books={books} 
          addToCart={addToCart} cart={cart} />} />
          <Route path="/cart" element={<Cart books={books} cart={cart}
          changeQuantity={changeQuantity} />} />
          
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
