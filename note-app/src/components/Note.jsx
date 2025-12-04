import DeleteIcon from '@mui/icons-material/Delete';
import './Note.css'
import './DeleteIcon.css'
export default function Note({id,text,date,handleDelete}){
    return(
        <div className="note">
            <span>{text}</span>
           <div className="footer">
            <small>{date}</small>
            <DeleteIcon onClick={()=>handleDelete(id)} className='delete-icon' />
           </div>
        </div>
    )
}            