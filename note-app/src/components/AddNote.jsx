import { useState } from 'react';
import './AddNote.css';
export default function AddNote({handleAddNote}){
    const[noteText,setNoteText]=useState('')
    let characterLength = 300;

    const handleChange=(event)=>{
        if(characterLength-event.target.value.length>=0){
             setNoteText(event.target.value);
        }
    }

    const handleSave=()=>{                    /*Prop Drilling*/
         if(noteText.trim().length>0) {
            handleAddNote(noteText)           /*trim() used to delete the white space issue which gets submitted even no text present*/
         }  
         setNoteText("")     
    }
    return(
        <div className="note-new">
            <textarea
             rows='8'cols='10' 
             placeholder="Type to add..."
             value={noteText}
            onChange={handleChange}>
            </textarea>
            <div className="note-footer">
                <small>{characterLength-noteText.length} Remaining</small>
                <button className="save" onClick={handleSave}>Save</button>
            </div>
        </div>
    )
}