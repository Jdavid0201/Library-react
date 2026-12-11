import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import { books } from './data';
// import BookDetail from './pages/BookDetail';
// import Cart from './pages/Cart';

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
    setCart((prevCart) => [...prevCart, { ...book, quantity: 1 }]);
  }

  function changeQuantity(book, quantity) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === book.id ? { ...item, quantity: Number(quantity) } : item
      )
    );
  }

  return (
    <Router>
      <div className="App">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books books={books} />} />
          {/* Uncomment once BookDetail and Cart are created:
          <Route
            path="/books/:id"
            element={
              <BookDetail
                books={books}
                addToCart={addToCart}
                cart={cart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                books={books}
                cart={cart}
                changeQuantity={changeQuantity}
              />
            }
          />
          */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
