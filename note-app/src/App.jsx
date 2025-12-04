import { v4 as uuidv4 } from 'uuid';
import { useEffect, useState } from 'react';


import NotesList from './components/NotesList';
import SearchBar from './components/SearchBar';
import Header from './components/Header';
export default function App(){
  const[notes,setNotes]=useState([
    {
    id:uuidv4(),
    text:"This is the first note",
    date: "03/02/2026"
  },
   {
    id:uuidv4(),
    text:"This is the second note",
    date: "03/02/2026"
  },
   {
    id:uuidv4(),
    text:"This is the third note",
    date: "03/02/2026"
  }
])

const [searchText,setSearchText]=useState("");

const [darkMode,setDarkMode]=useState(false);

useEffect(()=>{       //to retrieve the data stored in local storage for the first time, it only runs for the first time
   const saveNotes =JSON.parse(localStorage.getItem("react-note-app-data"))
},[])


useEffect(()=>{
  localStorage.setItem("react-note-app-data",JSON.stringify(notes)      //to store in local storage
)
},[notes])


const addNote=(Text)=>{
      const date=new Date();
      const newNote={
       id:uuidv4(),
        text: Text,
        date : date.toLocaleDateString()
      }
    const newNotes=[...notes,newNote]
    setNotes(newNotes);
  }

  const deleteNote=(id)=>{
    const newNotes = notes.filter((note)=>note.id != id);
     setNotes(newNotes);

  }

  return(
    <div className={`${darkMode && "dark-mode"}`}>   
         <div className='container'>
      <Header handleToggle={setDarkMode}/>
      <SearchBar handleSearchText={setSearchText}/>
      <NotesList notes={notes.filter((note)=>note.text.toLowerCase().includes(searchText))} //for search 
      handleAddNote={addNote}
      handleDelete = {deleteNote}
      />
    </div>
   </div>
  )
} 