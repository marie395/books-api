const books = require("../data/books");

const getBooks = (req, res) => {

  let result = [...books];

  const {
    genre,
    search,
    minPrice,
    maxPrice,
    sort,
    inStock
  } = req.query;

  if (genre) {
    result = result.filter(
      book => book.genre === genre
    );
  }

  if (search) {
    result = result.filter(
      book =>
        book.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        book.author
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }

  if (minPrice) {
    result = result.filter(
      b => b.price >= Number(minPrice)
    );
  }

  if (maxPrice) {
    result = result.filter(
      b => b.price <= Number(maxPrice)
    );
  }

  if (inStock === "true") {
    result = result.filter(
      b => b.stock > 0
    );
  }

  if (sort === "price_asc") {
    result.sort((a,b)=>a.price-b.price);
  }

  if (sort === "price_desc") {
    result.sort((a,b)=>b.price-a.price);
  }

  if (sort === "title") {
    result.sort((a,b)=>
      a.title.localeCompare(b.title)
    );
  }

  res.json(result);
};

const getBookById = (req,res)=>{
  const book = books.find(
    b=>b.id===Number(req.params.id)
  );

  if(!book){
    return res.status(404).json({
      message:"Livre introuvable"
    });
  }

  res.json(book);
};

const createBook = (req,res)=>{

  const newBook = {
    id: Date.now(),
    ...req.body
  };

  books.push(newBook);

  res.status(201).json(newBook);
};

const updateBook = (req,res)=>{

  const index = books.findIndex(
    b=>b.id===Number(req.params.id)
  );

  if(index===-1){
    return res.status(404).json({
      message:"Livre introuvable"
    });
  }

  books[index] = {
    ...books[index],
    ...req.body
  };

  res.json(books[index]);
};

const deleteBook = (req,res)=>{

  const index = books.findIndex(
    b=>b.id===Number(req.params.id)
  );

  if(index===-1){
    return res.status(404).json({
      message:"Livre introuvable"
    });
  }

  const deleted = books.splice(index,1);

  res.json(deleted[0]);
};

const getStats = (req,res)=>{
  res.json({
    totalBooks: books.length
  });
};

const lowStock = (req,res)=>{
  res.json(
    books.filter(b=>b.stock<5)
  );
};

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getStats,
  lowStock
};