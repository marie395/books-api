import { useState } from "react";

function BookForm({ onSubmit }) {

 const [form,setForm] =
 useState({
  title:"",
  author:"",
  price:"",
  genre:"",
  stock:""
 });

 const handleSubmit=(e)=>{
  e.preventDefault();

  onSubmit(form);

  setForm({
   title:"",
   author:"",
   price:"",
   genre:"",
   stock:""
  });
 };

 return (
  <form onSubmit={handleSubmit}>
   <input
    placeholder="Titre"
    value={form.title}
    onChange={(e)=>
      setForm({
       ...form,
       title:e.target.value
      })
    }
   />

   <button>
    Ajouter
   </button>
  </form>
 );
}

export default BookForm;