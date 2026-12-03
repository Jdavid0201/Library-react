import React from "react";
import Book from "./ui/Book";
import { books } from "../data";

const Featured = () => {
    console.log(books);
    console.log();
  return (
    <section id="featured">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Featured <span className="purple">Books</span>
          </h2>
          <div className="books">
            {books
              .filter((book) => book.featured)
              .slice(0, 4)
              .map((book) => (
                <Book key={book.id} book={book} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
