const API = "/api/books";

export const getBooks = async () => {
 const res = await fetch(API);
 return res.json();
};

export const createBook = async (book)=>{
 const res = await fetch(API,{
  method:"POST",
  headers:{
   "Content-Type":"application/json"
  },
  body:JSON.stringify(book)
 });

 return res.json();
};

export const deleteBook = async(id)=>{
 await fetch(`${API}/${id}`,{
  method:"DELETE"
 });
};