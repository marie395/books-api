import BookCard from "./BookCard";

function BookList({
 books,
 onDelete
}) {
 return (
  <>
   {books.map(book=>(
    <BookCard
     key={book.id}
     book={book}
     onDelete={onDelete}
    />
   ))}
  </>
 );
}

export default BookList;