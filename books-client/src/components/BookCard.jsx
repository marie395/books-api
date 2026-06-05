function BookCard({ book, onDelete }) {
  return (
    <div>
      <h3>{book.title}</h3>

      <p>{book.author}</p>

      <p>{book.price} €</p>

      <p>Stock : {book.stock}</p>

      {book.stock < 5 &&
      <p>⚠ Stock faible</p>}

      <button>
        Edit
      </button>

      <button
       onClick={()=>
        onDelete(book.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default BookCard;