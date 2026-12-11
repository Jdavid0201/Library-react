import React from "react";
import { books } from "../data";
import Book from '../components/ui/Book';

const Books = () => {
  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__container">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__title">All Books </h2>
                <select name="filter">
                  <option value="" selected disabled>
                    Sort
                  </option>
                  <option value="LOW_TO_HIGH">Price, Low to High</option>
                  <option value="HIGH_TO_LOW">Price, High to Low</option>
                  <option value="RATING">Rating</option>
                </select>
              </div>
              <div className="books"></div>
              {books.map((book) => (
                <Book book={book} key={book.id} />      
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Books;
