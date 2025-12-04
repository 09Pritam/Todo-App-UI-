import './Header.css'

export default function Header({handleToggle}){
    return(
        <div className="header">
            <h1>Notes</h1>
            <button onClick={()=>{handleToggle((prevState)=>!prevState)}
        } className="toggle-button">Toggle</button>
        </div>
    )
}