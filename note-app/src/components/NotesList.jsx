import './NoteList.css';
import Note from './Note.jsx'
import AddNote from './AddNote.jsx';
export default function NotesList({notes,handleAddNote,handleDelete}){
    return(
        <div className="notes-list">
          {notes.map((note)=>
            <Note key={note.id} id={note.id} text={note.text} date={note.date} handleDelete={handleDelete}/>
          
          )}
            <AddNote handleAddNote={handleAddNote}/>
        </div>
    )
}